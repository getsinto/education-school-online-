require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('🚀 Setting up minimal database schema...');

async function setupMinimal() {
  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    console.log('📋 Database setup instructions:');
    console.log('');
    console.log('1. Go to your Supabase dashboard:');
    console.log('   https://supabase.com/dashboard/project/ybheehgqarrtinrdmcga');
    console.log('');
    console.log('2. Click on "SQL Editor" in the left sidebar');
    console.log('');
    console.log('3. Copy and paste this SQL and click "Run":');
    console.log('');
    console.log('-- Enable extensions and create types');
    console.log('CREATE EXTENSION IF NOT EXISTS "uuid-ossp";');
    console.log('CREATE TYPE user_role AS ENUM (\'admin\', \'teacher\', \'student\', \'parent\');');
    console.log('');
    console.log('-- Create profiles table');
    console.log('CREATE TABLE profiles (');
    console.log('    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,');
    console.log('    full_name TEXT NOT NULL,');
    console.log('    role user_role NOT NULL DEFAULT \'student\',');
    console.log('    avatar_url TEXT,');
    console.log('    phone TEXT,');
    console.log('    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL');
    console.log(');');
    console.log('');
    console.log('4. After running the SQL, test again with: node test-connection.js');
    console.log('');
    console.log('✨ This will create the basic structure needed to test the app!');
    
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
  }
}

setupMinimal();