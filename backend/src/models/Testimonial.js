// Supabase Testimonials Table Model
/*
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  position VARCHAR(255),
  company VARCHAR(255),
  content TEXT NOT NULL,
  image VARCHAR(500),
  rating INT CHECK (rating >= 1 AND rating <= 5),
  featured BOOLEAN DEFAULT FALSE,
  "order" INT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
*/

export const testimonialQueries = {
  async getAll(supabase) {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('order', { ascending: true })
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getById(supabase, id) {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async getFeatured(supabase) {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('featured', true)
      .order('order', { ascending: true });
    if (error) throw error;
    return data;
  },

  async create(supabase, testimonialData) {
    const { data, error } = await supabase
      .from('testimonials')
      .insert([testimonialData])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(supabase, id, updates) {
    const { data, error } = await supabase
      .from('testimonials')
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
      .from('testimonials')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};

export default testimonialQueries;
