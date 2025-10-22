-- Insert sample course categories
INSERT INTO course_categories (id, name, slug, description, icon) VALUES
    ('550e8400-e29b-41d4-a716-446655440001', 'Mathematics', 'mathematics', 'Mathematical concepts and problem solving', 'calculator'),
    ('550e8400-e29b-41d4-a716-446655440002', 'Science', 'science', 'Natural sciences including physics, chemistry, and biology', 'microscope'),
    ('550e8400-e29b-41d4-a716-446655440003', 'Language Arts', 'language-arts', 'English literature, writing, and communication skills', 'book-open'),
    ('550e8400-e29b-41d4-a716-446655440004', 'Computer Science', 'computer-science', 'Programming, algorithms, and computer technology', 'monitor'),
    ('550e8400-e29b-41d4-a716-446655440005', 'History', 'history', 'World history and historical analysis', 'scroll'),
    ('550e8400-e29b-41d4-a716-446655440006', 'Arts', 'arts', 'Visual arts, music, and creative expression', 'palette');

-- Note: The following inserts will need actual user IDs from auth.users
-- This is sample data structure - replace UUIDs with real user IDs after user registration

-- Sample admin user profile (replace with actual auth.users ID)
-- INSERT INTO profiles (id, full_name, role, bio) VALUES
--     ('admin-user-id-here', 'Admin User', 'admin', 'System administrator');

-- Sample teacher profiles (replace with actual auth.users IDs)
-- INSERT INTO profiles (id, full_name, role, bio, phone, city, country) VALUES
--     ('teacher-1-id-here', 'Dr. Sarah Johnson', 'teacher', 'Mathematics professor with 15 years of experience', '+1-555-0101', 'New York', 'USA'),
--     ('teacher-2-id-here', 'Prof. Michael Brown', 'teacher', 'English literature expert and published author', '+1-555-0102', 'Boston', 'USA'),
--     ('teacher-3-id-here', 'Dr. Emily Davis', 'teacher', 'Science educator specializing in physics and chemistry', '+1-555-0103', 'Chicago', 'USA');

-- Sample courses (uncomment and update teacher_id values after creating teacher accounts)
-- INSERT INTO courses (id, title, slug, description, price, duration_weeks, level, category_id, teacher_id, status, is_featured) VALUES
--     ('course-1-id-here', 'Introduction to Algebra', 'introduction-to-algebra', 'Learn the fundamentals of algebra including linear equations, polynomials, and factoring', 99.99, 8, 'beginner', '550e8400-e29b-41d4-a716-446655440001', 'teacher-1-id-here', 'published', true),
--     ('course-2-id-here', 'English Literature Classics', 'english-literature-classics', 'Explore timeless works of English literature and develop critical analysis skills', 89.99, 12, 'intermediate', '550e8400-e29b-41d4-a716-446655440003', 'teacher-2-id-here', 'published', false),
--     ('course-3-id-here', 'Physics Fundamentals', 'physics-fundamentals', 'Understanding the basic principles of physics including mechanics, thermodynamics, and waves', 119.99, 10, 'beginner', '550e8400-e29b-41d4-a716-446655440002', 'teacher-3-id-here', 'published', true);

-- Sample lessons (uncomment and update course_id values after creating courses)
-- INSERT INTO lessons (course_id, title, description, content, order_index, is_free_preview) VALUES
--     ('course-1-id-here', 'What is Algebra?', 'Introduction to algebraic thinking', 'Algebra is a branch of mathematics dealing with symbols and the rules for manipulating those symbols...', 1, true),
--     ('course-1-id-here', 'Variables and Constants', 'Understanding variables and constants in algebra', 'In algebra, we use letters to represent unknown values called variables...', 2, false),
--     ('course-1-id-here', 'Linear Equations', 'Solving linear equations step by step', 'A linear equation is an equation that makes a straight line when graphed...', 3, false);

-- Sample announcements
INSERT INTO announcements (title, content, target_role, created_by, is_pinned) VALUES
    ('Welcome to St Haroon Online School!', 'We are excited to have you join our learning community. Please complete your profile and explore our courses.', 'all', (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1), true),
    ('New Course Categories Available', 'We have added new course categories including Computer Science and Arts. Check them out!', 'student', (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1), false);

-- Sample quiz questions structure (JSON format)
-- This is an example of how quiz questions should be structured
/*
Sample quiz questions JSON structure:
[
  {
    "id": 1,
    "question": "What is 2 + 2?",
    "type": "multiple_choice",
    "options": ["3", "4", "5", "6"],
    "correct_answer": 1,
    "points": 10,
    "explanation": "2 + 2 equals 4"
  },
  {
    "id": 2,
    "question": "Solve for x: 2x + 5 = 15",
    "type": "multiple_choice",
    "options": ["5", "10", "7.5", "2.5"],
    "correct_answer": 0,
    "points": 15,
    "explanation": "2x = 15 - 5 = 10, so x = 5"
  }
]
*/

-- Sample chat conversation messages structure (JSON format)
/*
Sample chat messages JSON structure:
[
  {
    "role": "user",
    "content": "How do I submit my assignment?",
    "timestamp": "2024-01-15T10:30:00Z"
  },
  {
    "role": "assistant",
    "content": "To submit your assignment, go to the course page, find the assignment section, and click the 'Submit Assignment' button. You can upload files or type your response directly.",
    "timestamp": "2024-01-15T10:30:15Z"
  }
]
*/

-- Create some sample notification types for testing
-- (These will be created automatically by triggers, but here are examples)
/*
INSERT INTO notifications (user_id, title, message, type, link) VALUES
    ('student-user-id', 'Welcome!', 'Welcome to St Haroon Online School Platform', 'success', '/dashboard'),
    ('student-user-id', 'Assignment Due Soon', 'Your algebra assignment is due in 2 days', 'warning', '/assignments/assignment-id'),
    ('teacher-user-id', 'New Student Enrolled', 'A new student has enrolled in your Mathematics course', 'info', '/courses/course-id/students');
*/