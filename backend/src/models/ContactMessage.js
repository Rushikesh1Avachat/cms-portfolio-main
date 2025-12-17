// Supabase Contact Messages Table Model
/*
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  "read" BOOLEAN DEFAULT FALSE,
  replied BOOLEAN DEFAULT FALSE,
  reply_message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
*/

// models/ContactMessage.js - FINAL VERSION

// 🚨 CRITICAL FIX: Ensure your client import matches the structure of supabaseClient.js
// If supabaseClient.js does 'export default client', then you use 'import supabase from...'
// If it does 'export const supabase = client', then you use 'import { supabase } from...'
import { supabase } from '../config/supabaseClient.js';

const contactMessageQueries = {
    // Supabase table name: 'contact_messages'

    async getAll() {
        const { data, error } = await supabase
            .from('contact_messages')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data;
    },

    async getById(id) {
        // Ensure 'id' is a valid UUID here. Controller should pass it correctly now.
        const { data, error } = await supabase
            .from('contact_messages')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        return data;
    },

    // ... (getUnread, create methods are omitted but assumed correct)

    async update(id, updates) {
        // This is the core function for the reply logic
        const { data, error } = await supabase
            .from('contact_messages')
            .update({
                ...updates,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async markAsRead(id) {
        return this.update(id, { read: true });
    },

    async addReply(id, replyMessage) {
        // This is the function called by the controller
        return this.update(id, {
            replied: true,
            reply_message: replyMessage
        });
    },

    async delete(id) {
        const { error } = await supabase
            .from('contact_messages')
            .delete()
            .eq('id', id);

        if (error) throw error;
    }
};

export default contactMessageQueries;

