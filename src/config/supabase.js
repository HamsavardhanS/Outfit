import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase credentials not found. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.');
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');

// Helper function to check if user is admin
export const isAdmin = async (userId) => {
    try {
        const { data, error } = await supabase
            .from('users')
            .select('is_admin')
            .eq('id', userId)
            .single();

        if (error) throw error;
        return data?.is_admin || false;
    } catch (error) {
        console.error('Error checking admin status:', error);
        return false;
    }
};

// Helper function to upload image to Supabase Storage
export const uploadImage = async (file, bucket = 'products') => {
    try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { data, error } = await supabase.storage
            .from(bucket)
            .upload(filePath, file);

        if (error) throw error;

        const { data: { publicUrl } } = supabase.storage
            .from(bucket)
            .getPublicUrl(filePath);

        return publicUrl;
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
};

// Helper function to delete image from Supabase Storage
export const deleteImage = async (imageUrl, bucket = 'products') => {
    try {
        const fileName = imageUrl.split('/').pop();
        const { error } = await supabase.storage
            .from(bucket)
            .remove([fileName]);

        if (error) throw error;
        return true;
    } catch (error) {
        console.error('Error deleting image:', error);
        throw error;
    }
};

export default supabase;
