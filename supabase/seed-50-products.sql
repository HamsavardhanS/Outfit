-- ============================================
-- Clothify - 50 Sample Products with Real Images
-- Run this in Supabase SQL Editor after database setup
-- ============================================

INSERT INTO products (title, description, price, original_price, brand, category, sizes, colors, images, stock, is_featured, rating, review_count) VALUES

-- Men's T-Shirts (10 products)
('Classic White Crew Neck', 'Premium cotton crew neck t-shirt with comfortable fit', 599, 999, 'Nike', 'men', ARRAY['S', 'M', 'L', 'XL'], ARRAY['White', 'Black', 'Navy'], ARRAY['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'], 50, true, 4.5, 120),
('Graphic Print Tee', 'Trendy graphic design with modern aesthetics', 799, 1299, 'Adidas', 'men', ARRAY['M', 'L', 'XL'], ARRAY['Black', 'Gray'], ARRAY['https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800'], 45, true, 4.3, 89),
('V-Neck Cotton Tee', 'Soft breathable cotton v-neck design', 649, 1099, 'Puma', 'men', ARRAY['S', 'M', 'L'], ARRAY['Navy', 'Maroon'], ARRAY['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800'], 60, false, 4.2, 67),
('Polo Style T-Shirt', 'Classic polo collar with button details', 899, 1499, 'Tommy Hilfiger', 'men', ARRAY['M', 'L', 'XL'], ARRAY['White', 'Blue'], ARRAY['https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800'], 40, true, 4.6, 145),
('Striped Casual Tee', 'Horizontal stripes for casual style', 699, 1199, 'H&M', 'men', ARRAY['S', 'M', 'L'], ARRAY['Blue', 'Gray'], ARRAY['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800'], 55, false, 4.1, 54),
('Henley Neck Shirt', 'Button detail henley style tee', 749, 1249, 'Zara', 'men', ARRAY['M', 'L', 'XL'], ARRAY['Black', 'Olive'], ARRAY['https://images.unsplash.com/photo-1622445275576-721325763afe?w=800'], 35, false, 4.4, 78),
('Basic Round Neck', 'Essential wardrobe staple', 549, 899, 'Uniqlo', 'men', ARRAY['S', 'M', 'L', 'XL'], ARRAY['White', 'Black', 'Gray'], ARRAY['https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800'], 70, false, 4.0, 92),
('Athletic Fit Tee', 'Performance fabric for active lifestyle', 999, 1699, 'Under Armour', 'men', ARRAY['M', 'L', 'XL'], ARRAY['Black', 'Navy'], ARRAY['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800'], 30, false, 4.7, 156),
('Long Sleeve Tee', 'Full sleeve casual comfort', 849, 1399, 'Gap', 'men', ARRAY['S', 'M', 'L'], ARRAY['Gray', 'Navy'], ARRAY['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800'], 42, false, 4.3, 61),
('Oversized Fit Tee', 'Trendy oversized streetwear style', 899, 1499, 'Zara', 'men', ARRAY['L', 'XL'], ARRAY['Black', 'Beige'], ARRAY['https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=800'], 33, true, 4.5, 103),

-- Men's Jeans (8 products)
('Slim Fit Jeans', 'Modern slim fit denim', 1499, 2499, 'Levis', 'men', ARRAY['30', '32', '34', '36'], ARRAY['Blue', 'Black'], ARRAY['https://images.unsplash.com/photo-1542272604-787c3835535d?w=800'], 48, true, 4.6, 187),
('Regular Fit Denim', 'Classic regular fit comfort', 1299, 2199, 'Wrangler', 'men', ARRAY['30', '32', '34'], ARRAY['Blue', 'Gray'], ARRAY['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800'], 52, false, 4.4, 134),
('Skinny Jeans', 'Tapered skinny fit style', 1599, 2699, 'Zara', 'men', ARRAY['28', '30', '32'], ARRAY['Black', 'Blue'], ARRAY['https://images.unsplash.com/photo-1604176354204-9268737828e4?w=800'], 38, false, 4.2, 98),
('Distressed Denim', 'Trendy ripped and distressed', 1799, 2999, 'H&M', 'men', ARRAY['30', '32', '34'], ARRAY['Blue'], ARRAY['https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=800'], 25, true, 4.5, 142),
('Straight Fit Jeans', 'Timeless straight leg cut', 1399, 2299, 'Gap', 'men', ARRAY['32', '34', '36'], ARRAY['Blue', 'Black'], ARRAY['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800'], 44, false, 4.3, 115),
('Cargo Jeans', 'Utility pockets cargo style', 1699, 2799, 'Diesel', 'men', ARRAY['30', '32', '34'], ARRAY['Olive', 'Black'], ARRAY['https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800'], 31, false, 4.1, 76),
('Relaxed Fit Denim', 'Comfortable relaxed fit', 1249, 2099, 'Tommy Hilfiger', 'men', ARRAY['32', '34', '36'], ARRAY['Blue'], ARRAY['https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=800'], 47, false, 4.4, 128),
('Dark Wash Jeans', 'Premium dark wash denim', 1899, 3199, 'Calvin Klein', 'men', ARRAY['30', '32', '34'], ARRAY['Black'], ARRAY['https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=800'], 29, true, 4.7, 201),

-- Men's Shoes (7 products)
('Classic Sneakers', 'Comfortable everyday sneakers', 2499, 3999, 'Nike', 'men', ARRAY['8', '9', '10', '11'], ARRAY['White', 'Black'], ARRAY['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800'], 35, true, 4.8, 245),
('Running Shoes', 'Lightweight performance running', 2999, 4999, 'Adidas', 'men', ARRAY['8', '9', '10'], ARRAY['Blue', 'Black'], ARRAY['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'], 28, true, 4.7, 198),
('Casual Loafers', 'Elegant casual loafers', 1999, 3299, 'Clarks', 'men', ARRAY['8', '9', '10'], ARRAY['Brown', 'Black'], ARRAY['https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800'], 32, false, 4.5, 132),
('Sports Trainers', 'Multi-sport training shoes', 2799, 4599, 'Puma', 'men', ARRAY['9', '10', '11'], ARRAY['Black', 'Red'], ARRAY['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'], 24, false, 4.6, 167),
('Formal Oxfords', 'Classic formal dress shoes', 3499, 5999, 'Allen Edmonds', 'men', ARRAY['8', '9', '10'], ARRAY['Black', 'Brown'], ARRAY['https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800'], 18, false, 4.4, 89),
('Canvas Sneakers', 'Lightweight canvas casual', 1499, 2499, 'Converse', 'men', ARRAY['8', '9', '10', '11'], ARRAY['White', 'Black', 'Navy'], ARRAY['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800'], 42, false, 4.3, 156),
('High-Top Sneakers', 'Stylish high-top design', 2299, 3799, 'Vans', 'men', ARRAY['8', '9', '10'], ARRAY['Black', 'White'], ARRAY['https://images.unsplash.com/photo-1520256862855-398228c41684?w=800'], 26, true, 4.5, 178),

-- Women's Dresses (8 products)
('Floral Summer Dress', 'Light and breezy floral pattern', 1299, 2199, 'Zara', 'women', ARRAY['XS', 'S', 'M', 'L'], ARRAY['Pink', 'Blue'], ARRAY['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'], 38, true, 4.6, 189),
('Elegant Maxi Dress', 'Floor-length elegant design', 1899, 3199, 'H&M', 'women', ARRAY['S', 'M', 'L'], ARRAY['Black', 'Navy'], ARRAY['https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800'], 29, true, 4.7, 214),
('Casual Midi Dress', 'Versatile midi length', 1099, 1899, 'Forever 21', 'women', ARRAY['XS', 'S', 'M'], ARRAY['White', 'Beige'], ARRAY['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800'], 45, false, 4.4, 142),
('Party Cocktail Dress', 'Glamorous evening wear', 2499, 4199, 'Mango', 'women', ARRAY['S', 'M', 'L'], ARRAY['Red', 'Black'], ARRAY['https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800'], 22, true, 4.8, 267),
('Wrap Dress', 'Flattering wrap style', 1499, 2499, 'Gap', 'women', ARRAY['XS', 'S', 'M', 'L'], ARRAY['Blue', 'Green'], ARRAY['https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800'], 34, false, 4.5, 156),
('Shirt Dress', 'Classic shirt dress style', 1199, 1999, 'Uniqlo', 'women', ARRAY['S', 'M', 'L'], ARRAY['White', 'Blue'], ARRAY['https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?w=800'], 41, false, 4.3, 98),
('A-Line Dress', 'Timeless A-line silhouette', 1399, 2299, 'Zara', 'women', ARRAY['XS', 'S', 'M'], ARRAY['Black', 'Navy'], ARRAY['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'], 36, false, 4.4, 123),
('Bodycon Dress', 'Figure-hugging bodycon', 1699, 2899, 'Missguided', 'women', ARRAY['S', 'M', 'L'], ARRAY['Black', 'Red'], ARRAY['https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800'], 27, true, 4.6, 187),

-- Women's Tops (5 products)
('Silk Blouse', 'Luxurious silk fabric', 1299, 2199, 'Zara', 'women', ARRAY['XS', 'S', 'M'], ARRAY['White', 'Black'], ARRAY['https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=800'], 33, false, 4.5, 134),
('Casual T-Shirt', 'Comfortable everyday tee', 599, 999, 'H&M', 'women', ARRAY['S', 'M', 'L'], ARRAY['White', 'Pink', 'Blue'], ARRAY['https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=800'], 58, false, 4.2, 176),
('Off-Shoulder Top', 'Trendy off-shoulder design', 899, 1499, 'Forever 21', 'women', ARRAY['XS', 'S', 'M'], ARRAY['Black', 'White'], ARRAY['https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800'], 42, true, 4.4, 145),
('Crop Top', 'Modern cropped style', 699, 1199, 'Urban Outfitters', 'women', ARRAY['S', 'M', 'L'], ARRAY['Black', 'White', 'Pink'], ARRAY['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800'], 51, false, 4.3, 112),
('Peplum Top', 'Feminine peplum detail', 1099, 1899, 'Mango', 'women', ARRAY['XS', 'S', 'M'], ARRAY['Blue', 'Pink'], ARRAY['https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=800'], 29, false, 4.5, 98),

-- Accessories (12 products)
('Classic Leather Watch', 'Timeless leather strap watch', 2999, 4999, 'Fossil', 'accessories', ARRAY['One Size'], ARRAY['Brown', 'Black'], ARRAY['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'], 25, true, 4.7, 234),
('Smart Watch', 'Feature-packed smartwatch', 8999, 14999, 'Apple', 'accessories', ARRAY['One Size'], ARRAY['Black', 'Silver'], ARRAY['https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800'], 15, true, 4.9, 456),
('Aviator Sunglasses', 'Classic aviator style', 1499, 2499, 'Ray-Ban', 'accessories', ARRAY['One Size'], ARRAY['Black', 'Gold'], ARRAY['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800'], 32, true, 4.6, 189),
('Wayfarer Sunglasses', 'Iconic wayfarer design', 1299, 2199, 'Ray-Ban', 'accessories', ARRAY['One Size'], ARRAY['Black', 'Tortoise'], ARRAY['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800'], 28, false, 4.5, 167),
('Leather Belt', 'Premium leather belt', 899, 1499, 'Tommy Hilfiger', 'accessories', ARRAY['32', '34', '36'], ARRAY['Brown', 'Black'], ARRAY['https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=800'], 45, false, 4.4, 145),
('Canvas Belt', 'Casual canvas webbing', 499, 899, 'Levis', 'accessories', ARRAY['One Size'], ARRAY['Black', 'Navy', 'Olive'], ARRAY['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800'], 52, false, 4.2, 98),
('Leather Backpack', 'Stylish leather backpack', 3499, 5999, 'Herschel', 'accessories', ARRAY['One Size'], ARRAY['Brown', 'Black'], ARRAY['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800'], 22, true, 4.8, 278),
('Canvas Tote Bag', 'Eco-friendly canvas tote', 799, 1299, 'Baggu', 'accessories', ARRAY['One Size'], ARRAY['Beige', 'Black'], ARRAY['https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800'], 38, false, 4.3, 134),
('Crossbody Bag', 'Compact crossbody style', 1999, 3299, 'Michael Kors', 'accessories', ARRAY['One Size'], ARRAY['Black', 'Brown'], ARRAY['https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=800'], 26, false, 4.6, 201),
('Wallet', 'Slim leather wallet', 1299, 2199, 'Bellroy', 'accessories', ARRAY['One Size'], ARRAY['Black', 'Brown'], ARRAY['https://images.unsplash.com/photo-1627123424574-724758594e93?w=800'], 41, false, 4.5, 156),
('Baseball Cap', 'Classic baseball cap', 599, 999, 'Nike', 'accessories', ARRAY['One Size'], ARRAY['Black', 'Navy', 'White'], ARRAY['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800'], 55, false, 4.3, 187),
('Beanie Hat', 'Warm knit beanie', 499, 899, 'Carhartt', 'accessories', ARRAY['One Size'], ARRAY['Black', 'Gray', 'Navy'], ARRAY['https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800'], 48, false, 4.4, 123);

-- Success message
DO $$
BEGIN
  RAISE NOTICE '✅ Successfully added 50 sample products!';
  RAISE NOTICE '📊 Breakdown:';
  RAISE NOTICE '   - Men: 25 products (T-shirts, Jeans, Shoes)';
  RAISE NOTICE '   - Women: 13 products (Dresses, Tops)';
  RAISE NOTICE '   - Accessories: 12 products (Watches, Bags, Sunglasses, etc.)';
  RAISE NOTICE '🎯 All products have real Unsplash images, ratings, and stock!';
END $$;
