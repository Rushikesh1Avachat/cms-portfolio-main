// Supabase Media Table Model
/*
CREATE TABLE media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  filename VARCHAR(255) NOT NULL,
  url VARCHAR(500) NOT NULL,
  type VARCHAR(50) CHECK (type IN ('image', 'document', 'video')),
  size INT,
  mimetype VARCHAR(100),
  uploaded_by VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
*/

export const mediaQueries = {
  async getAll(supabase) {
    const { data, error } = await supabase
      .from('media')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getById(supabase, id) {
    const { data, error } = await supabase
      .from('media')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async getByType(supabase, type) {
    const { data, error } = await supabase
      .from('media')
      .select('*')
      .eq('type', type)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async create(supabase, mediaData) {
    const { data, error } = await supabase
      .from('media')
      .insert([mediaData])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(supabase, id, updates) {
    const { data, error } = await supabase
      .from('media')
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
      .from('media')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};

export default mediaQueries;
