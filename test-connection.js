require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

// Test connection with your database
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('🔗 Testing Supabase connection...');
console.log('📍 URL:', supabaseUrl);
console.log('🔑 Key:', supabaseKey ? `${supabaseKey.substring(0, 20)}...` : 'NOT SET');

async function testConnection() {
  try {
    if (!supabaseUrl || !supabaseKey) {
      console.error('❌ Missing environment variables');
      console.error('Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local');
      return;
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Test basic connection
    console.log('🧪 Testing basic connection...');
    const { data, error } = await supabase.from('profiles').select('count').limit(1);
    
    if (error) {
      if (error.message.includes('relation "profiles" does not exist')) {
        console.log('⚠️  Database connected but schema not set up yet');
        console.log('📋 Please run the database migrations first');
        console.log('📖 See SETUP_DATABASE.md for instructions');
      } else {
        console.error('❌ Connection error:', error.message);
      }
    } else {
      console.log('✅ Database connection successful!');
      console.log('📊 Schema appears to be set up correctly');
    }
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
  }
}

testConnection();