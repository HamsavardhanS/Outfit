# Generate 200 sample products with real Unsplash images
import random

# Product categories and their items
men_products = {
    "T-Shirts": 15,
    "Shirts": 10,
    "Jeans": 10,
    "Pants": 8,
    "Jackets": 7,
    "Shoes": 10
}

women_products = {
    "Dresses": 15,
    "Tops": 12,
    "Jeans": 10,
    "Skirts": 8,
    "Jackets": 10,
    "Heels": 8,
    "Handbags": 7
}

kids_products = {
    "T-Shirts": 12,
    "Shorts": 8,
    "Jeans": 8,
    "Sneakers": 7,
    "Jackets": 5
}

accessories = {
    "Watches": 8,
    "Sunglasses": 8,
    "Belts": 6,
    "Bags": 8
}

brands = ["Nike", "Adidas", "Puma", "H&M", "Zara", "Levis", "Tommy Hilfiger", "Calvin Klein", "Gap", "Uniqlo"]
colors = ["Black", "White", "Navy", "Gray", "Red", "Blue", "Green", "Beige", "Brown"]
sizes_men = ["S", "M", "L", "XL", "XXL"]
sizes_women = ["XS", "S", "M", "L", "XL"]
sizes_kids = ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"]

# Unsplash image URLs for different categories
unsplash_images = {
    "men_tshirt": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    "men_shirt": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
    "men_jeans": "https://images.unsplash.com/photo-1542272604-787c3835535d",
    "men_jacket": "https://images.unsplash.com/photo-1551028719-00167b16eac5",
    "men_shoes": "https://images.unsplash.com/photo-1549298916-b41d501d3772",
    "women_dress": "https://images.unsplash.com/photo-1595777457583-95e059d581b8",
    "women_top": "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5",
    "women_jeans": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
    "women_heels": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2",
    "kids_tshirt": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea",
    "kids_shoes": "https://images.unsplash.com/photo-1514989940723-e8e51635b782",
    "watch": "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    "sunglasses": "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
    "bag": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa"
}

def generate_product_sql(category, subcategory, index, total_in_category):
    brand = random.choice(brands)
    price = random.randint(500, 5000)
    original_price = int(price * random.uniform(1.2, 1.8))
    stock = random.randint(10, 100)
    is_featured = "true" if index < 3 else "false"  # First 3 in each category are featured
    
    # Select appropriate sizes
    if category == "men":
        sizes = random.sample(sizes_men, random.randint(3, 5))
    elif category == "women":
        sizes = random.sample(sizes_women, random.randint(3, 5))
    else:
        sizes = random.sample(sizes_kids, random.randint(3, 4))
    
    # Select colors
    product_colors = random.sample(colors, random.randint(2, 4))
    
    # Get image URL
    image_key = f"{category}_{subcategory.lower().replace(' ', '_').replace('-', '_')}"
    if image_key not in unsplash_images:
        image_key = list(unsplash_images.keys())[0]
    
    image_url = f"{unsplash_images[image_key]}?w=800&q=80"
    
    title = f"{brand} {subcategory} #{index+1}"
    description = f"Premium quality {subcategory.lower()} from {brand}"
    
    sizes_array = "ARRAY['" + "', '".join(sizes) + "']"
    colors_array = "ARRAY['" + "', '".join(product_colors) + "']"
    images_array = f"ARRAY['{image_url}']"
    
    return f"('{title}', '{description}', {price}, {original_price}, '{brand}', '{category}', {sizes_array}, {colors_array}, {images_array}, {stock}, {is_featured})"

# Generate SQL
sql_lines = []
sql_lines.append("-- Clothify Sample Products (200 items with real Unsplash images)")
sql_lines.append("-- Run this after setting up the database\n")
sql_lines.append("INSERT INTO products (title, description, price, original_price, brand, category, sizes, colors, images, stock, is_featured) VALUES")

products_sql = []

# Men's products (60)
for subcategory, count in men_products.items():
    for i in range(count):
        products_sql.append(generate_product_sql("men", subcategory, i, count))

# Women's products (70)
for subcategory, count in women_products.items():
    for i in range(count):
        products_sql.append(generate_product_sql("women", subcategory, i, count))

# Kids' products (40)
for subcategory, count in kids_products.items():
    for i in range(count):
        products_sql.append(generate_product_sql("kids", subcategory, i, count))

# Accessories (30)
for subcategory, count in accessories.items():
    for i in range(count):
        products_sql.append(generate_product_sql("accessories", subcategory, i, count))

sql_lines.append(",\n".join(products_sql) + ";")

# Write to file
with open("seed-products-complete.sql", "w") as f:
    f.write("\n".join(sql_lines))

print(f"Generated {len(products_sql)} products!")
print("File saved as: seed-products-complete.sql")
