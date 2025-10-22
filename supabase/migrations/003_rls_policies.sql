-- Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignment_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE parent_student_relations ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON profiles
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "Teachers can view student profiles in their courses" ON profiles
    FOR SELECT USING (
        role = 'student' AND EXISTS (
            SELECT 1 FROM enrollments e
            JOIN courses c ON c.id = e.course_id
            WHERE e.student_id = profiles.id 
            AND c.teacher_id = auth.uid()
        )
    );

CREATE POLICY "Parents can view their children's profiles" ON profiles
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM parent_student_relations psr
            WHERE psr.student_id = profiles.id 
            AND psr.parent_id = auth.uid()
        )
    );

-- Course categories policies (public read)
CREATE POLICY "Anyone can view course categories" ON course_categories
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage course categories" ON course_categories
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Courses policies
CREATE POLICY "Anyone can view published courses" ON courses
    FOR SELECT USING (status = 'published');

CREATE POLICY "Teachers can view their own courses" ON courses
    FOR SELECT USING (teacher_id = auth.uid());

CREATE POLICY "Teachers can manage their own courses" ON courses
    FOR ALL USING (teacher_id = auth.uid());

CREATE POLICY "Admins can manage all courses" ON courses
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "Students can view courses they're enrolled in" ON courses
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM enrollments 
            WHERE course_id = courses.id AND student_id = auth.uid()
        )
    );

-- Lessons policies
CREATE POLICY "Students can view lessons of enrolled courses" ON lessons
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM enrollments 
            WHERE course_id = lessons.course_id AND student_id = auth.uid()
        ) OR is_free_preview = true
    );

CREATE POLICY "Teachers can manage lessons of their courses" ON lessons
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE id = lessons.course_id AND teacher_id = auth.uid()
        )
    );

CREATE POLICY "Admins can manage all lessons" ON lessons
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Enrollments policies
CREATE POLICY "Students can view their own enrollments" ON enrollments
    FOR SELECT USING (student_id = auth.uid());

CREATE POLICY "Students can create their own enrollments" ON enrollments
    FOR INSERT WITH CHECK (student_id = auth.uid());

CREATE POLICY "Teachers can view enrollments for their courses" ON enrollments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE id = enrollments.course_id AND teacher_id = auth.uid()
        )
    );

CREATE POLICY "Admins can manage all enrollments" ON enrollments
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "Parents can view their children's enrollments" ON enrollments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM parent_student_relations psr
            WHERE psr.student_id = enrollments.student_id 
            AND psr.parent_id = auth.uid()
        )
    );

-- Lesson progress policies
CREATE POLICY "Students can manage their own lesson progress" ON lesson_progress
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM enrollments 
            WHERE id = lesson_progress.enrollment_id AND student_id = auth.uid()
        )
    );

CREATE POLICY "Teachers can view lesson progress for their courses" ON lesson_progress
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM enrollments e
            JOIN courses c ON c.id = e.course_id
            WHERE e.id = lesson_progress.enrollment_id 
            AND c.teacher_id = auth.uid()
        )
    );

CREATE POLICY "Parents can view their children's lesson progress" ON lesson_progress
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM enrollments e
            JOIN parent_student_relations psr ON psr.student_id = e.student_id
            WHERE e.id = lesson_progress.enrollment_id 
            AND psr.parent_id = auth.uid()
        )
    );

-- Assignments policies
CREATE POLICY "Students can view assignments for enrolled courses" ON assignments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM enrollments 
            WHERE course_id = assignments.course_id AND student_id = auth.uid()
        )
    );

CREATE POLICY "Teachers can manage assignments for their courses" ON assignments
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE id = assignments.course_id AND teacher_id = auth.uid()
        )
    );

CREATE POLICY "Admins can manage all assignments" ON assignments
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Assignment submissions policies
CREATE POLICY "Students can manage their own submissions" ON assignment_submissions
    FOR ALL USING (student_id = auth.uid());

CREATE POLICY "Teachers can view/grade submissions for their assignments" ON assignment_submissions
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM assignments a
            JOIN courses c ON c.id = a.course_id
            WHERE a.id = assignment_submissions.assignment_id 
            AND c.teacher_id = auth.uid()
        )
    );

CREATE POLICY "Parents can view their children's submissions" ON assignment_submissions
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM parent_student_relations psr
            WHERE psr.student_id = assignment_submissions.student_id 
            AND psr.parent_id = auth.uid()
        )
    );

-- Quizzes policies
CREATE POLICY "Students can view quizzes for enrolled courses" ON quizzes
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM enrollments 
            WHERE course_id = quizzes.course_id AND student_id = auth.uid()
        )
    );

CREATE POLICY "Teachers can manage quizzes for their courses" ON quizzes
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE id = quizzes.course_id AND teacher_id = auth.uid()
        )
    );

CREATE POLICY "Admins can manage all quizzes" ON quizzes
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Quiz attempts policies
CREATE POLICY "Students can manage their own quiz attempts" ON quiz_attempts
    FOR ALL USING (student_id = auth.uid());

CREATE POLICY "Teachers can view quiz attempts for their quizzes" ON quiz_attempts
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM quizzes q
            JOIN courses c ON c.id = q.course_id
            WHERE q.id = quiz_attempts.quiz_id 
            AND c.teacher_id = auth.uid()
        )
    );

CREATE POLICY "Parents can view their children's quiz attempts" ON quiz_attempts
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM parent_student_relations psr
            WHERE psr.student_id = quiz_attempts.student_id 
            AND psr.parent_id = auth.uid()
        )
    );

-- Payments policies
CREATE POLICY "Users can view their own payments" ON payments
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can create their own payments" ON payments
    FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can view all payments" ON payments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Announcements policies
CREATE POLICY "Users can view announcements targeted to them" ON announcements
    FOR SELECT USING (
        target_role IS NULL OR 
        target_role = 'all' OR
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role::text = announcements.target_role::text
        )
    );

CREATE POLICY "Admins and teachers can create announcements" ON announcements
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role IN ('admin', 'teacher')
        )
    );

CREATE POLICY "Users can manage their own announcements" ON announcements
    FOR ALL USING (created_by = auth.uid());

-- Messages policies
CREATE POLICY "Users can view messages they sent or received" ON messages
    FOR SELECT USING (sender_id = auth.uid() OR receiver_id = auth.uid());

CREATE POLICY "Users can send messages" ON messages
    FOR INSERT WITH CHECK (sender_id = auth.uid());

CREATE POLICY "Users can update messages they received (mark as read)" ON messages
    FOR UPDATE USING (receiver_id = auth.uid());

-- Notifications policies
CREATE POLICY "Users can view their own notifications" ON notifications
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can update their own notifications" ON notifications
    FOR UPDATE USING (user_id = auth.uid());

-- Parent-student relations policies
CREATE POLICY "Parents can view their relations" ON parent_student_relations
    FOR SELECT USING (parent_id = auth.uid());

CREATE POLICY "Students can view their parent relations" ON parent_student_relations
    FOR SELECT USING (student_id = auth.uid());

CREATE POLICY "Admins can manage parent-student relations" ON parent_student_relations
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Chat conversations policies
CREATE POLICY "Users can manage their own chat conversations" ON chat_conversations
    FOR ALL USING (user_id = auth.uid());

-- Reviews policies
CREATE POLICY "Anyone can view reviews" ON reviews
    FOR SELECT USING (true);

CREATE POLICY "Students can create reviews for courses they completed" ON reviews
    FOR INSERT WITH CHECK (
        student_id = auth.uid() AND
        EXISTS (
            SELECT 1 FROM enrollments 
            WHERE student_id = auth.uid() 
            AND course_id = reviews.course_id 
            AND status = 'completed'
        )
    );

CREATE POLICY "Students can update their own reviews" ON reviews
    FOR UPDATE USING (student_id = auth.uid());

CREATE POLICY "Students can delete their own reviews" ON reviews
    FOR DELETE USING (student_id = auth.uid());