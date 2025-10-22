# 🗄️ Database Setup Guide for St Haroon Online School Platform

## 📋 Prerequisites

1. **Supabase Project**: You already have this (`ybheehgqarrtinrdmcga`)
2. **Database Connection**: `postgresql://postgres:[A#JSmYQFSD+74fv]@db.ybheehgqarrtinrdmcga.supabase.co:5432/postgres`

## 🔑 Step 1: Get Your Supabase API Keys

1. Go to your Supabase dashboard: https://supabase.com/dashboard/project/ybheehgqarrtinrdmcga
2. Navigate to **Settings** → **API**
3. Copy the following keys:
   - **anon public key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)
   - **service_role key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

## 🔧 Step 2: Update Environment Variables

Update your `.env.local` file with the actual keys:

```bash
# Replace these with your actual keys from Supabase dashboard
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_actual_service_role_key_here
```

## 🗃️ Step 3: Run Database Migrations

### Option A: Using Supabase Dashboard (Recommended)

1. Go to **SQL Editor** in your Supabase dashboard
2. Run the following SQL files in order:

#### 1. Initial Schema (`001_initial_schema.sql`)
```sql
-- Copy and paste the content from supabase/migrations/001_initial_schema.sql
```

#### 2. Functions and Triggers (`002_functions_and_triggers.sql`)
```sql
-- Copy and paste the content from supabase/migrations/002_functions_and_triggers.sql
```

#### 3. RLS Policies (`003_rls_policies.sql`)
```sql
-- Copy and paste the content from supabase/migrations/003_rls_policies.sql
```

#### 4. Seed Data (`004_seed_data.sql`)
```sql
-- Copy and paste the content from supabase/migrations/004_seed_data.sql
```

### Option B: Using Node.js Script

1. Update your API keys in `.env.local`
2. Run the setup script:
```bash
node scripts/setup-database.js
```

## 🧪 Step 4: Test the Connection

1. Start the development server:
```bash
npm run dev
```

2. Visit `http://localhost:3000`
3. Try to register a new account
4. Check if the data appears in your Supabase dashboard

## 📊 Step 5: Verify Database Setup

In your Supabase dashboard, go to **Table Editor** and verify these tables exist:

- ✅ `profiles`
- ✅ `course_categories`
- ✅ `courses`
- ✅ `enrollments`
- ✅ `lessons`
- ✅ `assignments`
- ✅ `quizzes`
- ✅ `payments`
- ✅ `notifications`
- ✅ `announcements`
- ✅ `calendar_events`
- ✅ `messages`
- ✅ `course_reviews`

## 🔐 Step 6: Configure Authentication

1. In Supabase dashboard, go to **Authentication** → **Settings**
2. Configure your site URL: `http://localhost:3000`
3. Add redirect URLs for production when ready

## 🎯 Step 7: Test User Roles

The system supports 4 user roles:
- **Admin**: Full system access
- **Teacher**: Course management, student tracking
- **Student**: Course enrollment, learning
- **Parent**: Child monitoring

## 🚀 Next Steps

Once the database is set up:

1. **Test Registration**: Create accounts for different roles
2. **Test Course Creation**: Create a sample course as a teacher
3. **Test Enrollment**: Enroll as a student
4. **Test Admin Functions**: Manage users and courses as admin

## 🆘 Troubleshooting

### Common Issues:

1. **Connection Error**: Verify your database URL and credentials
2. **Migration Fails**: Check if extensions are enabled
3. **RLS Errors**: Ensure policies are applied correctly
4. **Auth Issues**: Verify Supabase auth settings

### Need Help?

- Check Supabase logs in the dashboard
- Verify environment variables are loaded
- Test connection with a simple query

---

**Ready to proceed?** Once you have your API keys, we can complete the database setup and test the full platform! 🎉