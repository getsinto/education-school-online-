-- Function to handle new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, role)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
        COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'student')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers to relevant tables
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_courses_updated_at
    BEFORE UPDATE ON courses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_lessons_updated_at
    BEFORE UPDATE ON lessons
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_lesson_progress_updated_at
    BEFORE UPDATE ON lesson_progress
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_assignments_updated_at
    BEFORE UPDATE ON assignments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_quizzes_updated_at
    BEFORE UPDATE ON quizzes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payments_updated_at
    BEFORE UPDATE ON payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_announcements_updated_at
    BEFORE UPDATE ON announcements
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at
    BEFORE UPDATE ON reviews
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_chat_conversations_updated_at
    BEFORE UPDATE ON chat_conversations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to calculate course rating
CREATE OR REPLACE FUNCTION calculate_course_rating(course_uuid UUID)
RETURNS DECIMAL AS $$
DECLARE
    avg_rating DECIMAL;
BEGIN
    SELECT AVG(rating)::DECIMAL(3,2)
    INTO avg_rating
    FROM reviews
    WHERE course_id = course_uuid;
    
    UPDATE courses
    SET rating = avg_rating
    WHERE id = course_uuid;
    
    RETURN COALESCE(avg_rating, 0);
END;
$$ LANGUAGE plpgsql;

-- Function to update course progress
CREATE OR REPLACE FUNCTION update_course_progress(enrollment_uuid UUID)
RETURNS INTEGER AS $$
DECLARE
    total_lessons INTEGER;
    completed_lessons INTEGER;
    progress_percent INTEGER;
BEGIN
    -- Get total lessons for the course
    SELECT COUNT(*)
    INTO total_lessons
    FROM lessons l
    JOIN enrollments e ON l.course_id = e.course_id
    WHERE e.id = enrollment_uuid;
    
    -- Get completed lessons for this enrollment
    SELECT COUNT(*)
    INTO completed_lessons
    FROM lesson_progress lp
    WHERE lp.enrollment_id = enrollment_uuid
    AND lp.is_completed = true;
    
    -- Calculate progress percentage
    IF total_lessons > 0 THEN
        progress_percent := ROUND((completed_lessons::DECIMAL / total_lessons::DECIMAL) * 100);
    ELSE
        progress_percent := 0;
    END IF;
    
    -- Update enrollment progress
    UPDATE enrollments
    SET 
        progress_percentage = progress_percent,
        completed_at = CASE 
            WHEN progress_percent = 100 THEN NOW()
            ELSE NULL
        END,
        status = CASE 
            WHEN progress_percent = 100 THEN 'completed'::enrollment_status
            ELSE status
        END
    WHERE id = enrollment_uuid;
    
    RETURN progress_percent;
END;
$$ LANGUAGE plpgsql;

-- Function to send notification
CREATE OR REPLACE FUNCTION send_notification(
    recipient_id UUID,
    notification_title TEXT,
    notification_message TEXT,
    notification_type notification_type DEFAULT 'info',
    notification_link TEXT DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
    notification_id UUID;
BEGIN
    INSERT INTO notifications (user_id, title, message, type, link)
    VALUES (recipient_id, notification_title, notification_message, notification_type, notification_link)
    RETURNING id INTO notification_id;
    
    RETURN notification_id;
END;
$$ LANGUAGE plpgsql;

-- Function to update enrollment count
CREATE OR REPLACE FUNCTION update_enrollment_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE courses
        SET enrollment_count = enrollment_count + 1
        WHERE id = NEW.course_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE courses
        SET enrollment_count = enrollment_count - 1
        WHERE id = OLD.course_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update enrollment count
CREATE TRIGGER update_course_enrollment_count
    AFTER INSERT OR DELETE ON enrollments
    FOR EACH ROW EXECUTE FUNCTION update_enrollment_count();

-- Trigger to recalculate course rating when review is added/updated/deleted
CREATE OR REPLACE FUNCTION trigger_calculate_course_rating()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'DELETE' THEN
        PERFORM calculate_course_rating(OLD.course_id);
        RETURN OLD;
    ELSE
        PERFORM calculate_course_rating(NEW.course_id);
        RETURN NEW;
    END IF;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_course_rating_on_review_change
    AFTER INSERT OR UPDATE OR DELETE ON reviews
    FOR EACH ROW EXECUTE FUNCTION trigger_calculate_course_rating();

-- Trigger to update course progress when lesson is completed
CREATE OR REPLACE FUNCTION trigger_update_course_progress()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.is_completed = true AND (OLD.is_completed IS NULL OR OLD.is_completed = false) THEN
        PERFORM update_course_progress(NEW.enrollment_id);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_progress_on_lesson_completion
    AFTER UPDATE ON lesson_progress
    FOR EACH ROW EXECUTE FUNCTION trigger_update_course_progress();

-- Trigger to send notification on assignment submission
CREATE OR REPLACE FUNCTION notify_assignment_submission()
RETURNS TRIGGER AS $$
DECLARE
    teacher_id UUID;
    assignment_title TEXT;
    student_name TEXT;
BEGIN
    -- Get teacher and assignment details
    SELECT a.created_by, a.title
    INTO teacher_id, assignment_title
    FROM assignments a
    WHERE a.id = NEW.assignment_id;
    
    -- Get student name
    SELECT full_name
    INTO student_name
    FROM profiles
    WHERE id = NEW.student_id;
    
    -- Send notification to teacher
    PERFORM send_notification(
        teacher_id,
        'New Assignment Submission',
        student_name || ' has submitted assignment: ' || assignment_title,
        'info'::notification_type,
        '/assignments/' || NEW.assignment_id || '/submissions'
    );
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER notify_on_assignment_submission
    AFTER INSERT ON assignment_submissions
    FOR EACH ROW EXECUTE FUNCTION notify_assignment_submission();

-- Trigger to send notification when assignment is graded
CREATE OR REPLACE FUNCTION notify_assignment_graded()
RETURNS TRIGGER AS $$
DECLARE
    assignment_title TEXT;
BEGIN
    IF NEW.status = 'graded' AND OLD.status != 'graded' THEN
        -- Get assignment title
        SELECT title
        INTO assignment_title
        FROM assignments
        WHERE id = NEW.assignment_id;
        
        -- Send notification to student
        PERFORM send_notification(
            NEW.student_id,
            'Assignment Graded',
            'Your assignment "' || assignment_title || '" has been graded. Score: ' || 
            COALESCE(NEW.marks_obtained::TEXT, 'Not scored'),
            'success'::notification_type,
            '/assignments/' || NEW.assignment_id
        );
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER notify_on_assignment_graded
    AFTER UPDATE ON assignment_submissions
    FOR EACH ROW EXECUTE FUNCTION notify_assignment_graded();

-- Function to get student's children (for parents)
CREATE OR REPLACE FUNCTION get_student_children(parent_uuid UUID)
RETURNS TABLE(student_id UUID, student_name TEXT, relation_type TEXT) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        psr.student_id,
        p.full_name,
        psr.relation_type
    FROM parent_student_relations psr
    JOIN profiles p ON p.id = psr.student_id
    WHERE psr.parent_id = parent_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user can access student data (for parents)
CREATE OR REPLACE FUNCTION can_access_student_data(parent_uuid UUID, student_uuid UUID)
RETURNS BOOLEAN AS $$
DECLARE
    relation_exists BOOLEAN;
BEGIN
    SELECT EXISTS(
        SELECT 1 FROM parent_student_relations
        WHERE parent_id = parent_uuid AND student_id = student_uuid
    ) INTO relation_exists;
    
    RETURN relation_exists;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;