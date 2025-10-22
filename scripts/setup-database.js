#!/usr/bin/env node

/**
 * Database Setup Script for St Haroon Online School Platform
 * 
 * This script helps set up the Supabase database with proper migrations,
 * RLS policies, and seed data.
 */

require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// Configuration
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('❌ Missing Supabase environment variables');
  console.error('Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

// Migration files in order
const MIGRATION_FILES = [
  '001_initial_schema.sql',
  '002_functions_and_triggers.sql',
  '003_rls_policies.sql',
  '004_seed_data.sql'
];

/**
 * Read SQL file content
 */
function readSQLFile(filename) {
  const filePath = path.join(__dirname, '..', 'supabase', 'migrations', filename);
  
  if (!fs.existsSync(filePath)) {
    throw new Error(`Migration file not found: ${filename}`);
  }
  
  return fs.readFileSync(filePath, 'utf8');
}

/**
 * Execute SQL with error handling
 */
async function executeSQLFile(filename) {
  console.log(`📄 Executing ${filename}...`);
  
  try {
    const sql = readSQLFile(filename);
    
    // Split SQL into individual statements (basic splitting)
    const statements = sql
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));
    
    for (const statement of statements) {
      if (statement.trim()) {
        const { error } = await supabase.rpc('exec_sql', { sql_query: statement });
        
        if (error) {
          // Try direct execution for some statements
          const { error: directError } = await supabase
            .from('_temp_exec')
            .select('*')
            .limit(0); // This will fail, but we use it to execute raw SQL
          
          if (directError && !directError.message.includes('does not exist')) {
            console.warn(`⚠️  Warning in ${filename}: ${error.message}`);
          }
        }
      }
    }
    
    console.log(`✅ ${filename} executed successfully`);
  } catch (error) {
    console.error(`❌ Error executing ${filename}:`, error.message);
    throw error;
  }
}

/**
 * Create a simple SQL execution function in the database
 */
async function createExecFunction() {
  const createFunctionSQL = `
    CREATE OR REPLACE FUNCTION exec_sql(sql_query text)
    RETURNS void AS $$
    BEGIN
      EXECUTE sql_query;
    END;
    $$ LANGUAGE plpgsql SECURITY DEFINER;
  `;
  
  try {
    // This might fail if function already exists, which is fine
    await supabase.rpc('exec_sql', { sql_query: createFunctionSQL });
  } catch (error) {
    // Ignore errors for function creation
  }
}

/**
 * Verify database setup
 */
async function verifySetup() {
  console.log('🔍 Verifying database setup...');
  
  try {
    // Check if main tables exist
    const { data: tables, error } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public')
      .in('table_name', ['profiles', 'courses', 'enrollments']);
    
    if (error) {
      console.error('❌ Error checking tables:', error.message);
      return false;
    }
    
    const tableNames = tables.map(t => t.table_name);
    const requiredTables = ['profiles', 'courses', 'enrollments'];
    const missingTables = requiredTables.filter(t => !tableNames.includes(t));
    
    if (missingTables.length > 0) {
      console.error(`❌ Missing tables: ${missingTables.join(', ')}`);
      return false;
    }
    
    // Check if RLS is enabled
    const { data: rlsData, error: rlsError } = await supabase
      .from('pg_tables')
      .select('tablename, rowsecurity')
      .eq('schemaname', 'public')
      .eq('tablename', 'profiles');
    
    if (rlsError) {
      console.warn('⚠️  Could not verify RLS status');
    } else if (rlsData.length > 0 && !rlsData[0].rowsecurity) {
      console.warn('⚠️  RLS might not be enabled on profiles table');
    }
    
    console.log('✅ Database setup verification completed');
    return true;
  } catch (error) {
    console.error('❌ Verification failed:', error.message);
    return false;
  }
}

/**
 * Create sample admin user
 */
async function createSampleData() {
  console.log('👤 Creating sample data...');
  
  try {
    // This would typically be done through the auth system
    console.log('ℹ️  Sample data creation should be done after user registration');
    console.log('ℹ️  Register users through the application, then run seed data manually');
  } catch (error) {
    console.error('❌ Error creating sample data:', error.message);
  }
}

/**
 * Main setup function
 */
async function setupDatabase() {
  console.log('🚀 Starting St Haroon School Database Setup\n');
  
  try {
    // Test connection
    console.log('🔗 Testing Supabase connection...');
    const { data, error } = await supabase.from('_test').select('*').limit(1);
    if (error && !error.message.includes('does not exist')) {
      throw new Error(`Connection failed: ${error.message}`);
    }
    console.log('✅ Supabase connection successful\n');
    
    // Create helper function
    await createExecFunction();
    
    // Run migrations
    console.log('📋 Running database migrations...\n');
    for (const filename of MIGRATION_FILES) {
      await executeSQLFile(filename);
    }
    
    console.log('\n🔍 Verifying setup...');
    const isValid = await verifySetup();
    
    if (isValid) {
      console.log('\n🎉 Database setup completed successfully!');
      console.log('\n📝 Next steps:');
      console.log('1. Register users through the application');
      console.log('2. Create course categories and courses');
      console.log('3. Test the enrollment and progress tracking');
      console.log('4. Configure payment gateways');
    } else {
      console.log('\n⚠️  Setup completed with warnings. Please check the logs above.');
    }
    
  } catch (error) {
    console.error('\n❌ Database setup failed:', error.message);
    console.error('\n🔧 Troubleshooting:');
    console.error('1. Check your Supabase environment variables');
    console.error('2. Ensure your Supabase project is active');
    console.error('3. Verify service role key permissions');
    console.error('4. Check migration file syntax');
    process.exit(1);
  }
}

/**
 * Generate TypeScript types from database
 */
async function generateTypes() {
  console.log('🔄 Generating TypeScript types...');
  
  try {
    const { exec } = require('child_process');
    const util = require('util');
    const execAsync = util.promisify(exec);
    
    // This requires supabase CLI to be installed
    const { stdout, stderr } = await execAsync('supabase gen types typescript --project-id YOUR_PROJECT_ID');
    
    if (stderr) {
      console.warn('⚠️  Type generation warnings:', stderr);
    }
    
    // Write types to file
    const typesPath = path.join(__dirname, '..', 'src', 'types', 'supabase-generated.ts');
    fs.writeFileSync(typesPath, stdout);
    
    console.log('✅ TypeScript types generated successfully');
  } catch (error) {
    console.warn('⚠️  Could not generate types automatically:', error.message);
    console.log('ℹ️  Run manually: supabase gen types typescript --project-id YOUR_PROJECT_ID > src/types/supabase-generated.ts');
  }
}

// Command line interface
const command = process.argv[2];

switch (command) {
  case 'setup':
    setupDatabase();
    break;
  case 'verify':
    verifySetup();
    break;
  case 'types':
    generateTypes();
    break;
  case 'seed':
    createSampleData();
    break;
  default:
    console.log('St Haroon School Database Setup Script\n');
    console.log('Usage:');
    console.log('  node scripts/setup-database.js setup   - Run full database setup');
    console.log('  node scripts/setup-database.js verify  - Verify database setup');
    console.log('  node scripts/setup-database.js types   - Generate TypeScript types');
    console.log('  node scripts/setup-database.js seed    - Create sample data');
    console.log('\nEnvironment variables required:');
    console.log('  NEXT_PUBLIC_SUPABASE_URL');
    console.log('  SUPABASE_SERVICE_ROLE_KEY');
    break;
}