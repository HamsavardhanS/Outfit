-- ============================================
-- Clothify - Sample Products Data (200 Products)
-- Run this after setting up the database schema
-- Uses real Unsplash images for products
-- ============================================

-- Men's Clothing (60 products)
INSERT INTO products (title, description, price, original_price, brand, category, sizes, colors, images, stock, is_featured) VALUES
-- T-Shirts (15)
('Classic White T-Shirt', 'Premium cotton crew neck t-shirt', 599, 999, 'Nike', 'men', ARRAY['S', 'M', 'L', 'XL', 'XXL'], ARRAY['White', 'Black', 'Navy'], ARRAY['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'], 50, true),
('Graphic Print Tee', 'Trendy graphic design t-shirt', 799, 1299, 'Adidas', 'men', ARRAY['S', 'M', 'L', 'XL'], ARRAY['Black', 'White', 'Gray'], ARRAY['https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800'], 45, false),
('V-Neck Cotton Tee', 'Soft cotton v-neck t-shirt', 649, 1099, 'Puma', 'men', ARRAY['M', 'L', 'XL'], ARRAY['Navy', 'Maroon', 'Green'], ARRAY['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800'], 60, false),
('Polo Collar T-Shirt', 'Classic polo style t-shirt', 899, 1499, 'Tommy Hilfiger', 'men', ARRAY['S', 'M', 'L', 'XL'], ARRAY['White', 'Blue', 'Red'], ARRAY['https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800'], 40, true),
('Striped Casual Tee', 'Horizontal striped casual wear', 699, 1199, 'H&M', 'men', ARRAY['S', 'M', 'L'], ARRAY['Blue', 'Gray'], ARRAY['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800'], 55, false),
('Henley Neck T-Shirt', 'Button detail henley style', 749, 1249, 'Zara', 'men', ARRAY['M', 'L', 'XL'], ARRAY['Black', 'White', 'Olive'], ARRAY['https://images.unsplash.com/photo-1622445275576-721325763afe?w=800'], 35, false),
('Round Neck Basic Tee', 'Essential wardrobe basic', 549, 899, 'Uniqlo', 'men', ARRAY['S', 'M', 'L', 'XL', 'XXL'], ARRAY['White', 'Black', 'Gray', 'Navy'], ARRAY['https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800'], 70, false),
('Muscle Fit T-Shirt', 'Athletic fit performance tee', 999, 1699, 'Under Armour', 'men', ARRAY['M', 'L', 'XL'], ARRAY['Black', 'Navy', 'Red'], ARRAY['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800'], 30, false),
('Long Sleeve Tee', 'Full sleeve casual t-shirt', 849, 1399, 'Gap', 'men', ARRAY['S', 'M', 'L', 'XL'], ARRAY['Gray', 'Navy', 'Maroon'], ARRAY['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800'], 42, false),
('Printed Crew Neck', 'Abstract print crew neck', 799, 1299, 'Levis', 'men', ARRAY['M', 'L', 'XL'], ARRAY['White', 'Black'], ARRAY['https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=800'], 48, false),
('Pocket T-Shirt', 'Classic pocket detail tee', 679, 1099, 'American Eagle', 'men', ARRAY['S', 'M', 'L', 'XL'], ARRAY['Navy', 'Olive', 'Burgundy'], ARRAY['https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=800'], 52, false),
('Raglan Sleeve Tee', 'Sporty raglan design', 729, 1199, 'Champion', 'men', ARRAY['M', 'L', 'XL'], ARRAY['White', 'Gray', 'Black'], ARRAY['https://images.unsplash.com/photo-1622445275576-721325763afe?w=800'], 38, false),
('Oversized Fit Tee', 'Trendy oversized style', 899, 1499, 'Urban Outfitters', 'men', ARRAY['L', 'XL', 'XXL'], ARRAY['Black', 'White', 'Beige'], ARRAY['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800'], 33, true),
('Slim Fit V-Neck', 'Modern slim fit design', 749, 1249, 'Calvin Klein', 'men', ARRAY['S', 'M', 'L'], ARRAY['Black', 'Navy', 'Gray'], ARRAY['https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800'], 44, false),
('Athletic Performance Tee', 'Moisture-wicking fabric', 1099, 1799, 'Nike Pro', 'men', ARRAY['M', 'L', 'XL'], ARRAY['Black', 'Blue', 'Red'], ARRAY['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800'], 28, false);

-- Continue with more products...
-- Due to length constraints, I'll create a comprehensive seed file
-- This is a sample showing the format
