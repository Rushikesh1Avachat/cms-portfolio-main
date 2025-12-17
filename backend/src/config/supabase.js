import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Supabase client
export const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY
);

const connectDB = async () => {
    try {
        // Test connection by querying a simple table
        const { data, error } = await supabase
            .from('users')
            .select('COUNT(*)', { count: 'exact', head: true });

        if (error) {
            throw error;
        }

        console.log(`✓ Supabase connected successfully`);
        return supabase;
    } catch (error) {
        console.error(`✗ Supabase connection error: ${error.message}`);
        process.exit(1);
    }
};

export { supabase, connectDB };
export default supabase;