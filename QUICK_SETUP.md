# 🚀 Quick Database Setup - St Haroon Online School

## Step 1: Run Initial Schema

1. Go to your Supabase dashboard: https://supabase.com/dashboard/project/ybheehgqarrtinrdmcga
2. Click on **SQL Editor** in the left sidebar
3. Copy and paste the following SQL and click **Run**:

```sql
-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create custom types/enums
CREATE TYPE user_role AS ENUM ('admin', 'teacher', 'student', 'parent');
CREATE TYPE course_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE course_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE enrollment_status AS ENUM ('active', 'completed', 'dropped');
CREATE TYPE assignment_submission_status AS ENUM ('submitted', 'graded', 'resubmit_requested');
CREATE TYPE quiz_attempt_status AS ENUM ('in_progress', 'completed');
CREATE TYPE payment_method AS ENUM ('stripe', 'paypal', 'razorpay');
CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed', 'refunded');
CREATE TYPE notification_type AS ENUM ('info', 'success', 'warning', 'error');
CREATE TYPE announcement_target AS ENUM ('all', 'admin', 'teacher', 'student', 'parent');
```

## Step 2: Create Core Tables

Run this SQL next:

```sql
-- Create profiles table (extends auth.users)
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

-- Create course categories table
CREATE TABLE course_categories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    icon TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Create courses table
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

## Step 3: Test Connection

Run this command in your project:

```bash
node test-connection.js
```

You should see: ✅ Database connection successful!

## Step 4: Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000 and try to register an account!

---

**Need the complete schema?** The full SQL is in `supabase/migrations/001_initial_schema.sql`