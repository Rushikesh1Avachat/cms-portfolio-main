// Supabase User Table Model
// Schema definition for reference (already created in Supabase)
/*
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  refresh_tokens TEXT[] DEFAULT ARRAY[]::text[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
*/

// User query functions
export const userQueries = {
  // Get all users
  async getAll(supabase) {
    const { data, error } = await supabase
      .from('users')
      .select('*');
    if (error) throw error;
    return data;
  },

  // Get user by ID
  async getById(supabase, id) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  // Get user by email
  async getByEmail(supabase, email) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email.toLowerCase())
      .single();
    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows found
    return data || null;
  },

  // Create user
  async create(supabase, { email, password, name, role = 'admin' }) {
    const { data, error } = await supabase
      .from('users')
      .insert([{
        email: email.toLowerCase(),
        password,
        name,
        role,
        refresh_tokens: []
      }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Update user
  async update(supabase, id, updates) {
    const { data, error } = await supabase
      .from('users')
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

  // Add refresh token
  async addRefreshToken(supabase, userId, token) {
    const user = await this.getById(supabase, userId);
    const tokens = user.refresh_tokens || [];
    tokens.push(token);
    
    const { data, error } = await supabase
      .from('users')
      .update({
        refresh_tokens: tokens,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Remove refresh token
  async removeRefreshToken(supabase, userId, token) {
    const user = await this.getById(supabase, userId);
    const tokens = (user.refresh_tokens || []).filter(t => t !== token);
    
    const { data, error } = await supabase
      .from('users')
      .update({
        refresh_tokens: tokens,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Delete user
  async delete(supabase, id) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};

export default userQueries;
