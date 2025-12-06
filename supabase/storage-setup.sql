-- ============================================
-- Supabase Storage Setup for Product Images
-- Run this in Supabase SQL Editor
-- ============================================

-- Create storage bucket for products (if not exists)
INSERT INTO storage.buckets (id, name, public)
VALUES ('products', 'products', true)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- Storage Policies for Products Bucket
-- ============================================

-- Allow anyone to view/download product images (public bucket)
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'products');

-- Allow authenticated admins to upload product images
CREATE POLICY "Admins can upload product images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'products' AND
  EXISTS (
    SELECT 1 FROM public.users
    WHERE users.id = auth.uid() AND users.is_admin = TRUE
  )
);

-- Allow authenticated admins to update product images
CREATE POLICY "Admins can update product images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'products' AND
  EXISTS (
    SELECT 1 FROM public.users
    WHERE users.id = auth.uid() AND users.is_admin = TRUE
  )
);

-- Allow authenticated admins to delete product images
CREATE POLICY "Admins can delete product images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'products' AND
  EXISTS (
    SELECT 1 FROM public.users
    WHERE users.id = auth.uid() AND users.is_admin = TRUE
  )
);

-- ============================================
-- Verify Setup
-- ============================================
DO $$
BEGIN
  RAISE NOTICE '✅ Storage bucket "products" configured successfully!';
  RAISE NOTICE '📝 Next step: Make yourself admin by running:';
  RAISE NOTICE '   UPDATE users SET is_admin = TRUE WHERE email = ''your-email@example.com'';';
END $$;
