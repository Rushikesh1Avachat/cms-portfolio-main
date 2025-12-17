// Supabase Experience Table Model
/*
CREATE TABLE experience (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company VARCHAR(255) NOT NULL,
  position VARCHAR(255) NOT NULL,
  description TEXT,
  start_date DATE,
  end_date DATE,
  currently_working BOOLEAN DEFAULT FALSE,
  "order" INT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
*/

// export const experienceQueries = {
//   async getAll(supabase) {
//     const { data, error } = await supabase
//       .from('experience')
//       .select('*')
//       .order('order', { ascending: true })
//       .order('created_at', { ascending: false });
//     if (error) throw error;
//     return data;
//   },
//
//   async getById(supabase, id) {
//     const { data, error } = await supabase
//       .from('experience')
//       .select('*')
//       .eq('id', id)
//       .single();
//     if (error) throw error;
//     return data;
//   },
//
//   async create(supabase, experienceData) {
//     const { data, error } = await supabase
//       .from('experience')
//       .insert([experienceData])
//       .select()
//       .single();
//     if (error) throw error;
//     return data;
//   },
//
//   async update(supabase, id, updates) {
//     const { data, error } = await supabase
//       .from('experience')
//       .update({
//         ...updates,
//         updated_at: new Date().toISOString()
//       })
//       .eq('id', id)
//       .select()
//       .single();
//     if (error) throw error;
//     return data;
//   },
//
//   async delete(supabase, id) {
//     const { error } = await supabase
//       .from('experience')
//       .delete()
//       .eq('id', id);
//     if (error) throw error;
//   }
// };
//
// export default experienceQueries;
export const experienceQueries = {
  async getAll(supabase) {
    const { data, error } = await supabase
      .from('experience')
      .select('*')
      .order('order', { ascending: true })
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getById(supabase, id) {
    const { data, error } = await supabase
      .from('experience')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async create(supabase, experienceData) {
    const { data, error } = await supabase
      .from('experience')
      .insert([experienceData])
      .select();
    if (error) throw error;
    return data[0];
  },

  async update(supabase, id, updates) {
    const { data, error } = await supabase
      .from('experience')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select();
    if (error) throw error;
    return data[0];
  },

  async delete(supabase, id) {
    const { data, error } = await supabase
      .from('experience')
      .delete()
      .eq('id', id)
      .select();
    if (error) throw error;
    return data[0];
  }
};

export default experienceQueries;

