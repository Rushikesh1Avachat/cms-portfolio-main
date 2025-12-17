// Supabase Projects Table Model
/*
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(500),
  category VARCHAR(255),
  technologies TEXT[] DEFAULT ARRAY[]::text[],
  live_url VARCHAR(500),
  github_url VARCHAR(500),
  featured BOOLEAN DEFAULT FALSE,
  "order" INT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
*/

export const projectQueries = {
    async getAll(supabase) {
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('order', { ascending: true })
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    },

    async getById(supabase, id) {
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .eq('id', id)
            .single();
        if (error) throw error;
        return data;
    },

    // async getFeatured(supabase) {
    //     const { data, error } = await supabase
    //         .from('projects')
    //         .select('*')
    //         .eq('featured', true) // <-- if your record is false or null, you'll get []
    //         .order('order', { ascending: true, nullsFirst: true })
    //
    //     if (error) throw error;
    //     return data; // ✅ ALWAYS ARRAY
    // },
    async getFeatured(supabase) {
            const { data, error } = await supabase
                .from('projects')
                .select('*')
                // This is the core line: it only fetches records where featured is explicitly TRUE.
                .eq('featured', true)
                .order('order', { ascending: true, nullsFirst: true })

            if (error) throw error;
            return data; // This array will be empty if no project is marked TRUE.
        },



    async getByCategory(supabase, category) {
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .eq('category', category)
            .order('order', { ascending: true });
        if (error) throw error;
        return data;
    },

    async create(supabase, projectData) {
        const { data, error } = await supabase
            .from('projects')
            .insert([projectData])
            .select()
            .single();
        if (error) throw error;
        return data;
    },



    async update(supabase, id, updates) {
        const { data, error } = await supabase
            .from('projects')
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
            .from('projects')
            .delete()
            .eq('id', id);
        if (error) throw error;
    }
};

export default projectQueries;