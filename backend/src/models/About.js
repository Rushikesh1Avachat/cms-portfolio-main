// Supabase About Table Model
/*
CREATE TABLE about (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(500),
  resume VARCHAR(500),
  years_experience INT,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
*/

export const aboutQueries = {
  async getAll(supabase) {
    const { data, error } = await supabase
      .from('about')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getById(supabase, id) {
    const { data, error } = await supabase
      .from('about')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async create(supabase, aboutData) {
    const { data, error } = await supabase
      .from('about')
      .insert([aboutData])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(supabase, id, updates) {
    const { data, error } = await supabase
      .from('about')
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

  async delete(supabase, id) {
    const { error } = await supabase
      .from('about')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};

export default aboutQueries;
