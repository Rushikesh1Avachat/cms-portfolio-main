#!/usr/bin/env node

/**
 * Supabase Database Initialization Script
 * 
 * This script tests your Supabase connection and verifies all tables exist.
 * Run: node src/config/initDB.js
 * 
 * Requires:
 * - SUPABASE_URL environment variable
 * - SUPABASE_SERVICE_ROLE_KEY environment variable
 */

import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);
console.log("in supabase 23")
const tables = [
  'users',
  'about',
  'skills',
  'projects',
  'blogs',
  'experience',
  'services',
  'testimonials',
  'contact_messages',
  'media'
];
console.log("line no 36")
async function verifyTables() {
  console.log('\n=== Supabase Database Verification ===\n');
  
  let allTablesExist = true;
  
  for (const table of tables) {
    try {
      const { data, error, status } = await supabase
        .from(table)
        .select('COUNT(*)', { count: 'exact', head: true });
      
      if (status === 200) {
        console.log(`✓ Table "${table}" exists`);
      } else if (error?.code === '42P01') {
        console.log(`✗ Table "${table}" does NOT exist`);
        allTablesExist = false;
      } else {
        console.log(`? Table "${table}" - Status: ${status}`);
      }
    } catch (error) {
      console.log(`✗ Error checking table "${table}": ${error.message}`);
      allTablesExist = false;
    }
  }
  console.log("line 61")
  console.log('\n');
  
  if (allTablesExist) {
    console.log('✓ All tables verified successfully!\n');
    console.log('Next steps:');
    console.log('1. Update all controller files to use Supabase queries');
    console.log('2. Run the backend server: npm run dev');
    console.log('3. Test endpoints with Postman or Insomnia\n');
  } else {
    console.log('✗ Some tables are missing!\n');
    console.log('Steps to fix:');
    console.log('1. Go to Supabase SQL Editor');
    console.log('2. Copy the contents of src/config/schema.sql');
    console.log('3. Execute the SQL in Supabase console');
    console.log('4. Run this script again\n');
  }
}

async function getTableInfo() {
  console.log('=== Table Information ===\n');
  
  for (const table of tables) {
    try {
      const { data, count } = await supabase
        .from(table)
        .select('*', { count: 'exact' })
        .limit(0); // Get count without fetching data
      
      console.log(`${table}: ${count || 0} records`);
    } catch (error) {
      console.log(`${table}: Error - ${error.message}`);
    }
  }
  
  console.log('\n');
}

async function initialize() {
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║     Supabase Database Initialization Script            ║');
  console.log('╚════════════════════════════════════════════════════════╝\n');
  
  // Check environment variables
  if (!process.env.SUPABASE_URL) {
    console.log('✗ Error: SUPABASE_URL not set in .env file');
    console.log('  Add: SUPABASE_URL=your_project_url\n');
    process.exit(1);
  }
  
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.log('✗ Error: SUPABASE_SERVICE_ROLE_KEY not set in .env file');
    console.log('  Add: SUPABASE_SERVICE_ROLE_KEY=your_service_role_key\n');
    process.exit(1);
  }
  
  console.log('Connecting to Supabase...\n');
  
  try {
    // Test connection
    const { data, error } = await supabase
      .from('users')
      .select('COUNT(*)', { count: 'exact', head: true });
    
    if (error) {
      throw error;
    }
    
    console.log('✓ Successfully connected to Supabase!\n');
    
    // Verify tables
    await verifyTables();
    
    // Get table info
    await getTableInfo();
    
    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║          Database Initialization Complete!             ║');
    console.log('╚════════════════════════════════════════════════════════╝\n');
    
  } catch (error) {
    console.log(`✗ Connection failed: ${error.message}\n`);
    console.log('Troubleshooting:');
    console.log('1. Verify SUPABASE_URL is correct (Settings → API in Supabase)');
    console.log('2. Verify SUPABASE_SERVICE_ROLE_KEY is correct');
    console.log('3. Check your internet connection');
    console.log('4. Ensure your Supabase project is active (not paused)\n');
    process.exit(1);
  }
}

// Run initialization
initialize().catch(error => {
  console.error('Fatal error:', error.message);
  process.exit(1);
});

export { supabase };
