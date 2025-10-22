# St Haroon Online School Platform - Database Schema Documentation

## Overview

This document describes the complete database schema for the St Haroon Online School Platform. The schema is designed to support a comprehensive learning management system with role-based access control, course management, progress tracking, assignments, quizzes, payments, and communication features.

## Database Design Principles

1. **Referential Integrity**: All foreign key relationships are properly defined with appropriate cascade rules
2. **Row Level Security (RLS)**: Comprehensive security policies ensure users can only access data they're authorized to see
3. **Performance Optimization**: Strategic indexes on frequently queried columns and search fields
4. **Audit Trail**: Automatic timestamp tracking for created_at and updated_at fields
5. **Scalability**: JSONB fields for flexible data storage where appropriate

## Core Tables

### 1. profiles
Extends Supabase's `auth.users` table with additional user information.

```sql
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT NOT NULL,
    role user_role NOT NULL DEFAULT 'student',
    avatar_url TEXT,
    phone TEXT,
    date_of_birth DATE,
    address TEXT,
    city TEXT,
    country TEXT,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

**Key Features:**
- Automatically created when a user signs up (via trigger)
- Role-based access control (admin, teacher, student, parent)
- Comprehensive user profile information
- Linked to Supabase authentication

### 2. course_categories
Organizes courses into categories for better navigation and filtering.

```sql
CREATE TABLE course_categories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    icon TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

**Key Features:**
- Unique slugs for URL-friendly navigation
- Icon support for UI display
- Public read access for course browsing

### 3. courses
The main course entity containing all course information.

```sql
CREATE TABLE courses (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    thumbnail_url TEXT,
    price DECIMAL(10,2) NOT NULL DEFAULT 0,
    discount_price DECIMAL(10,2),
    duration_weeks INTEGER NOT NULL DEFAULT 1,
    level course_level NOT NULL DEFAULT 'beginner',
    category_id UUID REFERENCES course_categories(id) ON DELETE SET NULL,
    teacher_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    status course_status NOT NULL DEFAULT 'draft',
    is_featured BOOLEAN DEFAULT FALSE,
    enrollment_count INTEGER DEFAULT 0,
    rating DECIMAL(3,2) CHECK (rating >= 0 AND rating <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

**Key Features:**
- Flexible pricing with discount support
- Automatic enrollment count tracking
- Calculated rating from reviews
- Status management (draft, published, archived)
- Full-text search capabilities

### 4. lessons
Individual lessons within courses, ordered sequentially.

```sql
CREATE TABLE lessons (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    content TEXT,
    video_url TEXT,
    video_duration INTEGER, -- in seconds
    order_index INTEGER NOT NULL,
    is_free_preview BOOLEAN DEFAULT FALSE,
    attachments JSONB, -- array of file objects
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    UNIQUE(course_id, order_index)
);
```

**Key Features:**
- Sequential ordering within courses
- Video content support with duration tracking
- Free preview lessons for marketing
- Flexible attachment system using JSONB

## Learning Progress Tables

### 5. enrollments
Tracks student enrollment in courses and overall progress.

```sql
CREATE TABLE enrollments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
    enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
    completed_at TIMESTAMP WITH TIME ZONE,
    status enrollment_status DEFAULT 'active' NOT NULL,
    payment_id UUID REFERENCES payments(id) ON DELETE SET NULL,
    UNIQUE(student_id, course_id)
);
```

**Key Features:**
- Automatic progress calculation
- Payment tracking integration
- Status management (active, completed, dropped)
- Completion timestamp tracking

### 6. lesson_progress
Detailed progress tracking for individual lessons.

```sql
CREATE TABLE lesson_progress (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    enrollment_id UUID REFERENCES enrollments(id) ON DELETE CASCADE NOT NULL,
    lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    time_spent INTEGER DEFAULT 0, -- in seconds
    last_position INTEGER DEFAULT 0, -- for video resumption
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    UNIQUE(enrollment_id, lesson_id)
);
```

**Key Features:**
- Video position tracking for resumption
- Time spent analytics
- Automatic course progress updates via triggers

## Assessment Tables

### 7. assignments
Course assignments created by teachers.

```sql
CREATE TABLE assignments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
    lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    due_date TIMESTAMP WITH TIME ZONE,
    total_marks INTEGER NOT NULL DEFAULT 100,
    attachments JSONB,
    created_by UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

### 8. assignment_submissions
Student submissions for assignments.

```sql
CREATE TABLE assignment_submissions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    assignment_id UUID REFERENCES assignments(id) ON DELETE CASCADE NOT NULL,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    content TEXT,
    attachments JSONB,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    marks_obtained INTEGER CHECK (marks_obtained >= 0),
    feedback TEXT,
    graded_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    graded_at TIMESTAMP WITH TIME ZONE,
    status assignment_submission_status DEFAULT 'submitted' NOT NULL,
    UNIQUE(assignment_id, student_id)
);
```

**Key Features:**
- Automatic notification system for submissions and grading
- Flexible content and file attachment support
- Grading workflow with feedback

### 9. quizzes
Interactive quizzes with flexible question types.

```sql
CREATE TABLE quizzes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
    lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    duration_minutes INTEGER NOT NULL DEFAULT 30,
    passing_score INTEGER NOT NULL DEFAULT 60,
    total_marks INTEGER NOT NULL DEFAULT 100,
    questions JSONB NOT NULL, -- array of question objects
    created_by UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

### 10. quiz_attempts
Student attempts at quizzes with timing and scoring.

```sql
CREATE TABLE quiz_attempts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE NOT NULL,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    answers JSONB,
    score INTEGER DEFAULT 0,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    submitted_at TIMESTAMP WITH TIME ZONE,
    time_taken INTEGER, -- in seconds
    status quiz_attempt_status DEFAULT 'in_progress' NOT NULL
);
```

**Key Features:**
- Flexible question format using JSONB
- Time tracking and limits
- Multiple attempt support
- Automatic scoring capabilities

## Payment and Commerce

### 11. payments
Payment transaction tracking for course purchases.

```sql
CREATE TABLE payments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'USD' NOT NULL,
    payment_method payment_method NOT NULL,
    transaction_id TEXT UNIQUE NOT NULL,
    status payment_status DEFAULT 'pending' NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

**Key Features:**
- Multi-gateway support (Stripe, PayPal, Razorpay)
- Currency flexibility
- Metadata for additional payment information
- Status tracking throughout payment lifecycle

## Communication Tables

### 12. announcements
System-wide and course-specific announcements.

```sql
CREATE TABLE announcements (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    target_role announcement_target,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    created_by UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    is_pinned BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

### 13. messages
Direct messaging between users.

```sql
CREATE TABLE messages (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    sender_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    receiver_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    subject TEXT NOT NULL,
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    parent_message_id UUID REFERENCES messages(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

### 14. notifications
System notifications for users.

```sql
CREATE TABLE notifications (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type notification_type DEFAULT 'info' NOT NULL,
    link TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

**Key Features:**
- Automatic notification generation via triggers
- Type-based styling (info, success, warning, error)
- Deep linking to relevant content
- Read status tracking

## Relationship Tables

### 15. parent_student_relations
Links parent accounts to student accounts for monitoring.

```sql
CREATE TABLE parent_student_relations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    parent_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    relation_type TEXT NOT NULL, -- e.g., "Father", "Mother", "Guardian"
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    UNIQUE(parent_id, student_id)
);
```

### 16. reviews
Course reviews and ratings from students.

```sql
CREATE TABLE reviews (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    UNIQUE(course_id, student_id)
);
```

### 17. chat_conversations
AI chatbot conversation history.

```sql
CREATE TABLE chat_conversations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    messages JSONB NOT NULL DEFAULT '[]'::jsonb, -- array of {role, content, timestamp}
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);
```

## Database Functions

### Core Functions

1. **handle_new_user()**: Automatically creates a profile when a user signs up
2. **calculate_course_rating()**: Recalculates course rating based on reviews
3. **update_course_progress()**: Updates enrollment progress based on lesson completion
4. **send_notification()**: Creates notifications for various events
5. **get_student_children()**: Returns children for parent accounts
6. **can_access_student_data()**: Checks parent access permissions

### Trigger Functions

1. **update_updated_at_column()**: Automatically updates timestamp fields
2. **update_enrollment_count()**: Maintains course enrollment counts
3. **trigger_calculate_course_rating()**: Updates ratings when reviews change
4. **trigger_update_course_progress()**: Updates progress on lesson completion
5. **notify_assignment_submission()**: Sends notifications for new submissions
6. **notify_assignment_graded()**: Notifies students when assignments are graded

## Row Level Security (RLS) Policies

### Security Principles

1. **Students**: Can only access their own data and enrolled courses
2. **Teachers**: Can access their courses and enrolled students' data
3. **Parents**: Can access their children's academic data
4. **Admins**: Have full system access
5. **Public**: Can view published courses and categories

### Key Policy Examples

```sql
-- Students can view their own enrollments
CREATE POLICY "Students can view their own enrollments" ON enrollments
    FOR SELECT USING (student_id = auth.uid());

-- Teachers can view enrollments for their courses
CREATE POLICY "Teachers can view enrollments for their courses" ON enrollments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM courses 
            WHERE id = enrollments.course_id AND teacher_id = auth.uid()
        )
    );

-- Parents can view their children's enrollments
CREATE POLICY "Parents can view their children's enrollments" ON enrollments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM parent_student_relations psr
            WHERE psr.student_id = enrollments.student_id 
            AND psr.parent_id = auth.uid()
        )
    );
```

## Performance Optimizations

### Indexes

1. **Foreign Key Indexes**: All foreign keys have corresponding indexes
2. **Status Indexes**: Frequently filtered status fields are indexed
3. **Search Indexes**: Full-text search indexes on course titles and descriptions
4. **Composite Indexes**: Multi-column indexes for common query patterns

### Query Optimization

1. **Materialized Views**: Consider for complex analytics queries
2. **Partial Indexes**: For status-based filtering
3. **JSONB Indexes**: GIN indexes on JSONB fields for efficient querying

## Data Integrity

### Constraints

1. **Check Constraints**: Rating ranges, progress percentages
2. **Unique Constraints**: Prevent duplicate enrollments, reviews
3. **Foreign Key Constraints**: Maintain referential integrity
4. **Not Null Constraints**: Ensure required fields are populated

### Cascade Rules

1. **CASCADE**: User deletion removes all related data
2. **SET NULL**: Optional references set to null when parent deleted
3. **RESTRICT**: Prevent deletion when child records exist

## Migration Strategy

### File Organization

1. **001_initial_schema.sql**: Core tables and indexes
2. **002_functions_and_triggers.sql**: Database functions and triggers
3. **003_rls_policies.sql**: Row Level Security policies
4. **004_seed_data.sql**: Initial data for testing

### Deployment Process

1. Run migrations in order
2. Verify RLS policies are active
3. Test with sample data
4. Monitor performance and adjust indexes as needed

## Monitoring and Maintenance

### Regular Tasks

1. **Analyze Query Performance**: Monitor slow queries
2. **Update Statistics**: Ensure query planner has current data
3. **Backup Verification**: Test backup and restore procedures
4. **Index Maintenance**: Monitor index usage and effectiveness

### Scaling Considerations

1. **Read Replicas**: For analytics and reporting
2. **Connection Pooling**: Manage database connections efficiently
3. **Partitioning**: Consider for large tables (payments, notifications)
4. **Archiving**: Strategy for old data (completed courses, old messages)

This schema provides a solid foundation for a comprehensive learning management system while maintaining security, performance, and scalability.