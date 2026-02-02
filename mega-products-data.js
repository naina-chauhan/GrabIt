// Mega Products Database - 600+ Products across 6 categories
// Run this in MongoDB Shell: mongosh -> use ecommerce -> load('mega-products-data.js')

// First, create categories
const beautyId = db.categories.insertOne({
  name: "Beauty & Personal Care",
  slug: "beauty-personal-care",
  description: "Cosmetics, skincare, haircare, and personal care products",
  isActive: true,
  parent: null,
  createdAt: new Date(),
  updatedAt: new Date()
}).insertedId;

const clothesId = db.categories.insertOne({
  name: "Fashion & Clothing",
  slug: "fashion-clothing",
  description: "Men's and women's clothing, accessories, and footwear",
  isActive: true,
  parent: null,
  createdAt: new Date(),
  updatedAt: new Date()
}).insertedId;

const sportsId = db.categories.insertOne({
  name: "Sports & Fitness",
  slug: "sports-fitness",
  description: "Sports equipment, fitness gear, and outdoor activities",
  isActive: true,
  parent: null,
  createdAt: new Date(),
  updatedAt: new Date()
}).insertedId;

const electronicsId = db.categories.insertOne({
  name: "Electronics & Gadgets",
  slug: "electronics-gadgets",
  description: "Latest electronics, gadgets, and tech accessories",
  isActive: true,
  parent: null,
  createdAt: new Date(),
  updatedAt: new Date()
}).insertedId;

const decorationId = db.categories.insertOne({
  name: "Home Decoration",
  slug: "home-decoration",
  description: "Home decor, furniture, and interior design items",
  isActive: true,
  parent: null,
  createdAt: new Date(),
  updatedAt: new Date()
}).insertedId;

const kitchenId = db.categories.insertOne({
  name: "Kitchen & Dining",
  slug: "kitchen-dining",
  description: "Kitchen appliances, cookware, and dining essentials",
  isActive: true,
  parent: null,
  createdAt: new Date(),
  updatedAt: new Date()
}).insertedId;

print("✅ Categories created successfully!");
print("📦 Inserting 600+ products...");

// BEAUTY & PERSONAL CARE PRODUCTS (100+)
const beautyProducts = [
  // Skincare
  { name: "Vitamin C Face Serum", price: 899, comparePrice: 1499, stock: 150, rating: 4.7, numReviews: 234, description: "Brightening vitamin C serum for glowing skin. Reduces dark spots and improves skin texture.", images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500", "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500", "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500"], sku: "BEA001", brand: "GlowLab", isFeatured: true },
  { name: "Hyaluronic Acid Moisturizer", price: 1299, comparePrice: 1999, stock: 200, rating: 4.8, numReviews: 456, description: "Deep hydration moisturizer with hyaluronic acid. Plumps and hydrates skin for 24 hours.", images: ["https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500", "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500", "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500"], sku: "BEA002", brand: "HydraGlow", isFeatured: true },
  { name: "Retinol Night Cream", price: 1599, comparePrice: 2499, stock: 120, rating: 4.6, numReviews: 189, description: "Anti-aging night cream with retinol. Reduces fine lines and wrinkles while you sleep.", images: ["https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500", "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500", "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500"], sku: "BEA003", brand: "YouthRevive", isFeatured: false },
  { name: "Niacinamide Serum", price: 799, comparePrice: 1299, stock: 180, rating: 4.5, numReviews: 312, description: "Pore-minimizing serum with niacinamide. Controls oil and refines skin texture.", images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500", "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500", "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500"], sku: "BEA004", brand: "PureGlow", isFeatured: false },
  { name: "Aloe Vera Gel", price: 399, comparePrice: 699, stock: 300, rating: 4.4, numReviews: 567, description: "Pure aloe vera gel for soothing and hydration. Multi-purpose for face, body, and hair.", images: ["https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500", "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500", "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500"], sku: "BEA005", brand: "NaturePure", isFeatured: true },
  
  // Makeup
  { name: "Matte Liquid Lipstick Set", price: 1199, comparePrice: 1899, stock: 250, rating: 4.7, numReviews: 423, description: "Long-lasting matte liquid lipstick set of 6 shades. Smudge-proof and transfer-resistant.", images: ["https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500", "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500", "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500"], sku: "BEA006", brand: "ColorStay", isFeatured: true },
  { name: "HD Foundation", price: 1499, comparePrice: 2299, stock: 180, rating: 4.6, numReviews: 289, description: "Full coverage HD foundation. Available in 12 shades for all skin tones.", images: ["https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500", "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500", "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500"], sku: "BEA007", brand: "FlawlessFinish", isFeatured: false },
  { name: "Eyeshadow Palette 18 Colors", price: 1799, comparePrice: 2999, stock: 150, rating: 4.8, numReviews: 512, description: "Professional eyeshadow palette with 18 highly pigmented shades. Matte and shimmer finishes.", images: ["https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500", "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500", "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500"], sku: "BEA008", brand: "GlamPalette", isFeatured: true },
  { name: "Waterproof Mascara", price: 699, comparePrice: 1199, stock: 220, rating: 4.5, numReviews: 378, description: "Volumizing waterproof mascara. Lengthens and defines lashes without clumping.", images: ["https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500", "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500", "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500"], sku: "BEA009", brand: "LashPerfect", isFeatured: false },
  { name: "Compact Powder", price: 899, comparePrice: 1499, stock: 200, rating: 4.4, numReviews: 234, description: "Oil-control compact powder. Sets makeup and provides matte finish all day.", images: ["https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500", "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500", "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500"], sku: "BEA010", brand: "SilkFinish", isFeatured: false },
];

// Add 90 more beauty products with variations
for (let i = 11; i <= 100; i++) {
  const categories = ["Skincare", "Makeup", "Haircare", "Fragrance", "Body Care"];
  const category = categories[i % 5];
  beautyProducts.push({
    name: `${category} Product ${i}`,
    price: Math.floor(Math.random() * 2000) + 500,
    comparePrice: Math.floor(Math.random() * 3000) + 1500,
    stock: Math.floor(Math.random() * 200) + 50,
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    numReviews: Math.floor(Math.random() * 500) + 50,
    description: `Premium ${category.toLowerCase()} product with advanced formula. Dermatologically tested and suitable for all skin types.`,
    images: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500"
    ],
    sku: `BEA${String(i).padStart(3, '0')}`,
    brand: ["GlowLab", "PureBeauty", "LuxeCosmetics", "NaturalGlow", "BeautyPro"][i % 5],
    isFeatured: i % 10 === 0
  });
}

db.products.insertMany(beautyProducts.map(p => ({
  ...p,
  category: beautyId,
  slug: p.name.toLowerCase().replace(/\s+/g, '-'),
  isActive: true,
  tags: ["beauty", "personal-care"],
  createdAt: new Date(),
  updatedAt: new Date()
})));

print(`✅ ${beautyProducts.length} Beauty products inserted!`);

// FASHION & CLOTHING PRODUCTS (100+)
const clothingProducts = [
  // Men's Wear
  { name: "Cotton Casual Shirt", price: 799, comparePrice: 1299, stock: 200, rating: 4.5, numReviews: 345, description: "Premium cotton casual shirt. Comfortable fit for everyday wear. Available in multiple colors.", images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500", "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500", "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"], sku: "CLO001", brand: "UrbanFit", isFeatured: true },
  { name: "Denim Jeans Slim Fit", price: 1499, comparePrice: 2499, stock: 180, rating: 4.7, numReviews: 567, description: "Classic slim fit denim jeans. Stretchable fabric for comfort. Durable and stylish.", images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=500", "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500", "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500"], sku: "CLO002", brand: "DenimCo", isFeatured: true },
  { name: "Formal Blazer", price: 2999, comparePrice: 4999, stock: 100, rating: 4.8, numReviews: 234, description: "Premium formal blazer for men. Perfect for office and formal occasions. Tailored fit.", images: ["https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500", "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500", "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500"], sku: "CLO003", brand: "EliteWear", isFeatured: false },
  
  // Women's Wear
  { name: "Floral Summer Dress", price: 1299, comparePrice: 2199, stock: 150, rating: 4.6, numReviews: 456, description: "Beautiful floral print summer dress. Lightweight and breathable fabric. Perfect for casual outings.", images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500", "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500", "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500"], sku: "CLO004", brand: "FloraFashion", isFeatured: true },
  { name: "Ethnic Kurti Set", price: 1799, comparePrice: 2999, stock: 200, rating: 4.7, numReviews: 678, description: "Traditional ethnic kurti with palazzo. Comfortable cotton fabric. Ideal for festive occasions.", images: ["https://images.unsplash.com/photo-1610652492500-ded49ceeb378?w=500", "https://images.unsplash.com/photo-1583391733956-6c78276477e5?w=500", "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500"], sku: "CLO005", brand: "EthnicElegance", isFeatured: true },
  { name: "Leather Jacket", price: 3999, comparePrice: 6999, stock: 80, rating: 4.9, numReviews: 289, description: "Genuine leather jacket. Premium quality with modern design. Perfect for winter fashion.", images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=500", "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500"], sku: "CLO006", brand: "LeatherLux", isFeatured: true },
  
  // Footwear
  { name: "Sports Running Shoes", price: 2499, comparePrice: 3999, stock: 150, rating: 4.6, numReviews: 534, description: "Lightweight running shoes with cushioned sole. Breathable mesh upper. Perfect for workouts.", images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500", "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500"], sku: "CLO007", brand: "RunPro", isFeatured: true },
  { name: "Formal Leather Shoes", price: 2999, comparePrice: 4999, stock: 120, rating: 4.7, numReviews: 345, description: "Classic formal leather shoes. Comfortable insole. Perfect for office and formal events.", images: ["https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500", "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500", "https://images.unsplash.com/photo-1582897085656-c636d006a246?w=500"], sku: "CLO008", brand: "ClassicStep", isFeatured: false },
  { name: "Casual Sneakers", price: 1799, comparePrice: 2999, stock: 200, rating: 4.5, numReviews: 678, description: "Trendy casual sneakers. Comfortable for all-day wear. Available in multiple colors.", images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500", "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500", "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=500"], sku: "CLO009", brand: "StreetStyle", isFeatured: false },
  { name: "Designer Handbag", price: 2499, comparePrice: 4499, stock: 100, rating: 4.8, numReviews: 234, description: "Elegant designer handbag. Premium quality material. Spacious with multiple compartments.", images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500", "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500", "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"], sku: "CLO010", brand: "LuxeBags", isFeatured: true },
];

for (let i = 11; i <= 100; i++) {
  const types = ["Shirt", "T-Shirt", "Jeans", "Dress", "Kurti", "Jacket", "Shoes", "Bag", "Watch", "Sunglasses"];
  const type = types[i % 10];
  clothingProducts.push({
    name: `${type} Style ${i}`,
    price: Math.floor(Math.random() * 3000) + 500,
    comparePrice: Math.floor(Math.random() * 5000) + 2000,
    stock: Math.floor(Math.random() * 200) + 50,
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    numReviews: Math.floor(Math.random() * 600) + 100,
    description: `Trendy ${type.toLowerCase()} with modern design. High-quality material and comfortable fit. Perfect for any occasion.`,
    images: [
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500",
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=500",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500"
    ],
    sku: `CLO${String(i).padStart(3, '0')}`,
    brand: ["UrbanFit", "TrendyWear", "StyleHub", "FashionPro", "ChicCollection"][i % 5],
    isFeatured: i % 8 === 0
  });
}

db.products.insertMany(clothingProducts.map(p => ({
  ...p,
  category: clothesId,
  slug: p.name.toLowerCase().replace(/\s+/g, '-'),
  isActive: true,
  tags: ["fashion", "clothing"],
  createdAt: new Date(),
  updatedAt: new Date()
})));

print(`✅ ${clothingProducts.length} Fashion products inserted!`);

// SPORTS & FITNESS PRODUCTS (100+)
const sportsProducts = [
  { name: "Yoga Mat Premium", price: 1299, comparePrice: 1999, stock: 250, rating: 4.7, numReviews: 456, description: "Non-slip yoga mat with extra cushioning. Eco-friendly material. Perfect for yoga and exercise.", images: ["https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500", "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500", "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500"], sku: "SPO001", brand: "YogaPro", isFeatured: true },
  { name: "Dumbbell Set 20kg", price: 2499, comparePrice: 3999, stock: 150, rating: 4.8, numReviews: 345, description: "Adjustable dumbbell set. Durable cast iron with rubber coating. Ideal for home workouts.", images: ["https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500", "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500", "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500"], sku: "SPO002", brand: "FitGear", isFeatured: true },
  { name: "Resistance Bands Set", price: 799, comparePrice: 1299, stock: 300, rating: 4.6, numReviews: 567, description: "Set of 5 resistance bands with different strengths. Portable and versatile for full-body workouts.", images: ["https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500", "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500", "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500"], sku: "SPO003", brand: "FlexBand", isFeatured: false },
  { name: "Treadmill Electric", price: 34999, comparePrice: 49999, stock: 50, rating: 4.9, numReviews: 189, description: "Electric treadmill with LCD display. Multiple speed settings. Foldable design for easy storage.", images: ["https://images.unsplash.com/photo-1576678927484-cc907957088c?w=500", "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500", "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500"], sku: "SPO004", brand: "RunMaster", isFeatured: true },
  { name: "Cricket Bat Professional", price: 2999, comparePrice: 4999, stock: 100, rating: 4.7, numReviews: 234, description: "Professional cricket bat made from English willow. Perfect balance and power. Tournament grade.", images: ["https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500", "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=500", "https://images.unsplash.com/photo-1593766787879-e8c78e09cec5?w=500"], sku: "SPO005", brand: "CricketPro", isFeatured: true },
  { name: "Football Size 5", price: 899, comparePrice: 1499, stock: 200, rating: 4.5, numReviews: 456, description: "Official size 5 football. Durable synthetic leather. Suitable for all playing surfaces.", images: ["https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=500", "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=500", "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500"], sku: "SPO006", brand: "GoalKing", isFeatured: false },
  { name: "Badminton Racket Set", price: 1799, comparePrice: 2999, stock: 150, rating: 4.6, numReviews: 345, description: "Professional badminton racket set of 2. Lightweight carbon fiber. Includes shuttlecocks.", images: ["https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=500", "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=500", "https://images.unsplash.com/photo-1593766787879-e8c78e09cec5?w=500"], sku: "SPO007", brand: "SmashPro", isFeatured: false },
  { name: "Gym Gloves Premium", price: 599, comparePrice: 999, stock: 250, rating: 4.4, numReviews: 289, description: "Padded gym gloves with wrist support. Breathable material. Perfect for weightlifting.", images: ["https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500", "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500", "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500"], sku: "SPO008", brand: "GripMax", isFeatured: false },
  { name: "Cycling Helmet", price: 1499, comparePrice: 2499, stock: 180, rating: 4.7, numReviews: 234, description: "Lightweight cycling helmet with adjustable fit. Ventilated design. Safety certified.", images: ["https://images.unsplash.com/photo-1557838923-2985c318be48?w=500", "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500", "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=500"], sku: "SPO009", brand: "SafeRide", isFeatured: true },
  { name: "Swimming Goggles", price: 499, comparePrice: 899, stock: 300, rating: 4.5, numReviews: 456, description: "Anti-fog swimming goggles with UV protection. Comfortable silicone seal. Adjustable strap.", images: ["https://images.unsplash.com/photo-1530549387789-4c1017266635?w=500", "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=500", "https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=500"], sku: "SPO010", brand: "AquaVision", isFeatured: false },
];

for (let i = 11; i <= 100; i++) {
  const items = ["Skipping Rope", "Kettlebell", "Ab Roller", "Push-up Bar", "Tennis Racket", "Basketball", "Volleyball", "Boxing Gloves", "Ankle Weights", "Protein Shaker"];
  const item = items[i % 10];
  sportsProducts.push({
    name: `${item} Pro ${i}`,
    price: Math.floor(Math.random() * 5000) + 500,
    comparePrice: Math.floor(Math.random() * 8000) + 2000,
    stock: Math.floor(Math.random() * 200) + 50,
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    numReviews: Math.floor(Math.random() * 500) + 100,
    description: `Professional ${item.toLowerCase()} for serious athletes. High-quality construction and durable materials. Perfect for training and competition.`,
    images: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500",
      "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500"
    ],
    sku: `SPO${String(i).padStart(3, '0')}`,
    brand: ["FitGear", "SportsPro", "ActiveLife", "PowerFit", "AthletePro"][i % 5],
    isFeatured: i % 9 === 0
  });
}

db.products.insertMany(sportsProducts.map(p => ({
  ...p,
  category: sportsId,
  slug: p.name.toLowerCase().replace(/\s+/g, '-'),
  isActive: true,
  tags: ["sports", "fitness"],
  createdAt: new Date(),
  updatedAt: new Date()
})));

print(`✅ ${sportsProducts.length} Sports products inserted!`);

// ELECTRONICS & GADGETS PRODUCTS (100+)
const electronicsProducts = [
  { name: "Wireless Bluetooth Earbuds", price: 2999, comparePrice: 4999, stock: 200, rating: 4.7, numReviews: 678, description: "True wireless earbuds with active noise cancellation. 30-hour battery life. IPX7 waterproof.", images: ["https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500", "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=500", "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=500"], sku: "ELE001", brand: "SoundMax", isFeatured: true },
  { name: "Smart Watch Fitness Tracker", price: 4999, comparePrice: 7999, stock: 150, rating: 4.8, numReviews: 534, description: "Advanced fitness tracker with heart rate monitor. GPS tracking. 7-day battery life.", images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500", "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500"], sku: "ELE002", brand: "TechWatch", isFeatured: true },
  { name: "Portable Power Bank 20000mAh", price: 1499, comparePrice: 2499, stock: 300, rating: 4.6, numReviews: 789, description: "High-capacity power bank with fast charging. Dual USB ports. LED display.", images: ["https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500", "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500", "https://images.unsplash.com/photo-1624823183493-ed5832f48f18?w=500"], sku: "ELE003", brand: "PowerPlus", isFeatured: false },
  { name: "Wireless Gaming Mouse", price: 2499, comparePrice: 3999, stock: 180, rating: 4.7, numReviews: 456, description: "RGB gaming mouse with 16000 DPI. Programmable buttons. Ergonomic design.", images: ["https://images.unsplash.com/photo-1527814050087-3793815479db?w=500", "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500", "https://images.unsplash.com/photo-1563297007-0686b7003af7?w=500"], sku: "ELE004", brand: "GamePro", isFeatured: true },
  { name: "Mechanical Keyboard RGB", price: 3999, comparePrice: 5999, stock: 120, rating: 4.8, numReviews: 345, description: "Mechanical gaming keyboard with RGB backlight. Blue switches. Anti-ghosting technology.", images: ["https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500", "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500", "https://images.unsplash.com/photo-1560762484-813fc97650a0?w=500"], sku: "ELE005", brand: "KeyMaster", isFeatured: true },
  { name: "Webcam Full HD 1080p", price: 2999, comparePrice: 4499, stock: 150, rating: 4.6, numReviews: 289, description: "Full HD webcam with auto-focus. Built-in microphone. Perfect for video calls and streaming.", images: ["https://images.unsplash.com/photo-1593642532400-2682810df593?w=500", "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=500", "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500"], sku: "ELE006", brand: "CamPro", isFeatured: false },
  { name: "USB-C Hub 7-in-1", price: 1799, comparePrice: 2999, stock: 200, rating: 4.5, numReviews: 456, description: "Multi-port USB-C hub. HDMI, USB 3.0, SD card reader. Compact and portable.", images: ["https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500", "https://images.unsplash.com/photo-1624823183493-ed5832f48f18?w=500", "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500"], sku: "ELE007", brand: "HubConnect", isFeatured: false },
  { name: "Bluetooth Speaker Portable", price: 2499, comparePrice: 3999, stock: 250, rating: 4.7, numReviews: 567, description: "Waterproof Bluetooth speaker. 360-degree sound. 12-hour battery life.", images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500", "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500", "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500"], sku: "ELE008", brand: "SoundWave", isFeatured: true },
  { name: "Ring Light with Tripod", price: 1999, comparePrice: 3499, stock: 180, rating: 4.6, numReviews: 345, description: "LED ring light with adjustable tripod. 3 color modes. Perfect for photography and videos.", images: ["https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=500", "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500", "https://images.unsplash.com/photo-1593642532400-2682810df593?w=500"], sku: "ELE009", brand: "LightPro", isFeatured: false },
  { name: "External SSD 1TB", price: 7999, comparePrice: 11999, stock: 100, rating: 4.9, numReviews: 234, description: "High-speed external SSD. USB 3.2 Gen 2. Compact and durable. 540MB/s read speed.", images: ["https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500", "https://images.unsplash.com/photo-1624823183493-ed5832f48f18?w=500", "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500"], sku: "ELE010", brand: "StoragePro", isFeatured: true },
];

for (let i = 11; i <= 100; i++) {
  const gadgets = ["Headphones", "Charger", "Cable", "Adapter", "Stand", "Case", "Screen Protector", "Memory Card", "USB Drive", "Laptop Bag"];
  const gadget = gadgets[i % 10];
  electronicsProducts.push({
    name: `${gadget} Premium ${i}`,
    price: Math.floor(Math.random() * 8000) + 500,
    comparePrice: Math.floor(Math.random() * 12000) + 3000,
    stock: Math.floor(Math.random() * 200) + 50,
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    numReviews: Math.floor(Math.random() * 700) + 100,
    description: `High-quality ${gadget.toLowerCase()} with latest technology. Durable and reliable. Compatible with all devices.`,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500",
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500"
    ],
    sku: `ELE${String(i).padStart(3, '0')}`,
    brand: ["TechGear", "GadgetPro", "SmartTech", "ElectroMax", "DigitalHub"][i % 5],
    isFeatured: i % 7 === 0
  });
}

db.products.insertMany(electronicsProducts.map(p => ({
  ...p,
  category: electronicsId,
  slug: p.name.toLowerCase().replace(/\s+/g, '-'),
  isActive: true,
  tags: ["electronics", "gadgets"],
  createdAt: new Date(),
  updatedAt: new Date()
})));

print(`✅ ${electronicsProducts.length} Electronics products inserted!`);

// HOME DECORATION PRODUCTS (100+)
const decorationProducts = [
  { name: "Modern Wall Clock", price: 1299, comparePrice: 2199, stock: 150, rating: 4.6, numReviews: 345, description: "Minimalist wall clock with silent movement. Perfect for living room and bedroom. Easy to install.", images: ["https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500", "https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?w=500", "https://images.unsplash.com/photo-1577811216033-8f5d0b8a0c8e?w=500"], sku: "DEC001", brand: "TimeArt", isFeatured: true },
  { name: "Ceramic Vase Set of 3", price: 1799, comparePrice: 2999, stock: 200, rating: 4.7, numReviews: 456, description: "Handcrafted ceramic vases in different sizes. Modern design. Perfect for flowers and decor.", images: ["https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500", "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500", "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500"], sku: "DEC002", brand: "ArtisanHome", isFeatured: true },
  { name: "LED Table Lamp", price: 1499, comparePrice: 2499, stock: 180, rating: 4.5, numReviews: 289, description: "Adjustable LED table lamp with touch control. 3 brightness levels. USB charging port.", images: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500", "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500", "https://images.unsplash.com/photo-1550985616-10810253b84d?w=500"], sku: "DEC003", brand: "LightHome", isFeatured: false },
  { name: "Canvas Wall Art Set", price: 2999, comparePrice: 4999, stock: 120, rating: 4.8, numReviews: 234, description: "Set of 3 canvas wall art prints. Modern abstract design. Ready to hang with frame.", images: ["https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=500", "https://images.unsplash.com/photo-1582561833985-d8e7e7c3e0e0?w=500", "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=500"], sku: "DEC004", brand: "ArtWall", isFeatured: true },
  { name: "Decorative Throw Pillows", price: 899, comparePrice: 1499, stock: 250, rating: 4.4, numReviews: 567, description: "Set of 2 decorative throw pillows. Soft velvet fabric. Multiple color options available.", images: ["https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500", "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500", "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500"], sku: "DEC005", brand: "ComfortHome", isFeatured: false },
  { name: "Artificial Plant Set", price: 1299, comparePrice: 2199, stock: 200, rating: 4.6, numReviews: 345, description: "Realistic artificial plants in decorative pots. Low maintenance. Perfect for home and office.", images: ["https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500", "https://images.unsplash.com/photo-1463320726281-696a485928c7?w=500", "https://images.unsplash.com/photo-1509937528035-ad76254b0356?w=500"], sku: "DEC006", brand: "GreenDecor", isFeatured: true },
  { name: "Decorative Mirror Round", price: 2499, comparePrice: 3999, stock: 100, rating: 4.7, numReviews: 234, description: "Large round decorative mirror with metal frame. Adds depth and light to any room.", images: ["https://images.unsplash.com/photo-1618220179428-22790b461013?w=500", "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=500", "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=500"], sku: "DEC007", brand: "ReflectHome", isFeatured: false },
  { name: "Scented Candle Set", price: 999, comparePrice: 1699, stock: 300, rating: 4.5, numReviews: 456, description: "Set of 3 scented candles in glass jars. Long-lasting fragrance. Perfect for relaxation.", images: ["https://images.unsplash.com/photo-1602874801006-e24aa9f9e22c?w=500", "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500", "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500"], sku: "DEC008", brand: "AromaHome", isFeatured: true },
  { name: "Wooden Photo Frame Set", price: 1499, comparePrice: 2499, stock: 180, rating: 4.6, numReviews: 289, description: "Set of 5 wooden photo frames in different sizes. Classic design. Wall mountable.", images: ["https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=500", "https://images.unsplash.com/photo-1582561833985-d8e7e7c3e0e0?w=500", "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=500"], sku: "DEC009", brand: "FrameArt", isFeatured: false },
  { name: "Decorative Rug 5x7 ft", price: 3999, comparePrice: 6999, stock: 80, rating: 4.8, numReviews: 178, description: "Soft decorative rug with modern pattern. Non-slip backing. Easy to clean.", images: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500", "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=500"], sku: "DEC010", brand: "RugStyle", isFeatured: true },
];

for (let i = 11; i <= 100; i++) {
  const items = ["Curtains", "Cushion", "Lamp", "Showpiece", "Wall Hanging", "Flower Pot", "Bookshelf", "Storage Box", "Coat Hanger", "Door Mat"];
  const item = items[i % 10];
  decorationProducts.push({
    name: `${item} Designer ${i}`,
    price: Math.floor(Math.random() * 5000) + 500,
    comparePrice: Math.floor(Math.random() * 8000) + 2000,
    stock: Math.floor(Math.random() * 200) + 50,
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    numReviews: Math.floor(Math.random() * 500) + 100,
    description: `Beautiful ${item.toLowerCase()} with modern design. High-quality materials. Enhances your home decor instantly.`,
    images: [
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500"
    ],
    sku: `DEC${String(i).padStart(3, '0')}`,
    brand: ["HomeStyle", "DecorPro", "ArtisanHome", "ModernLiving", "ElegantDecor"][i % 5],
    isFeatured: i % 8 === 0
  });
}

db.products.insertMany(decorationProducts.map(p => ({
  ...p,
  category: decorationId,
  slug: p.name.toLowerCase().replace(/\s+/g, '-'),
  isActive: true,
  tags: ["decoration", "home-decor"],
  createdAt: new Date(),
  updatedAt: new Date()
})));

print(`✅ ${decorationProducts.length} Decoration products inserted!`);

// KITCHEN & DINING PRODUCTS (100+)
const kitchenProducts = [
  { name: "Non-Stick Cookware Set", price: 3999, comparePrice: 6999, stock: 120, rating: 4.7, numReviews: 456, description: "7-piece non-stick cookware set. Induction compatible. Dishwasher safe. Includes frying pans and pots.", images: ["https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500", "https://images.unsplash.com/photo-1584990347449-39b4aa0c6d3c?w=500", "https://images.unsplash.com/photo-1565183928294-7d22f2d8c29b?w=500"], sku: "KIT001", brand: "ChefPro", isFeatured: true },
  { name: "Electric Kettle 1.8L", price: 1299, comparePrice: 1999, stock: 200, rating: 4.6, numReviews: 567, description: "Fast boiling electric kettle. Auto shut-off. Stainless steel body. 1500W power.", images: ["https://images.unsplash.com/photo-1563297007-0686b7003af7?w=500", "https://images.unsplash.com/photo-1585515320310-259814833e62?w=500", "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500"], sku: "KIT002", brand: "BoilMaster", isFeatured: false },
  { name: "Mixer Grinder 750W", price: 3499, comparePrice: 5499, stock: 150, rating: 4.8, numReviews: 345, description: "Powerful mixer grinder with 3 jars. Stainless steel blades. Multiple speed settings.", images: ["https://images.unsplash.com/photo-1585515320310-259814833e62?w=500", "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500", "https://images.unsplash.com/photo-1584990347449-39b4aa0c6d3c?w=500"], sku: "KIT003", brand: "MixPro", isFeatured: true },
  { name: "Dinner Set 24 Pieces", price: 2999, comparePrice: 4999, stock: 100, rating: 4.5, numReviews: 234, description: "Elegant dinner set for 6 people. Microwave and dishwasher safe. Modern design.", images: ["https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500", "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500", "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500"], sku: "KIT004", brand: "DineStyle", isFeatured: false },
  { name: "Knife Set with Block", price: 2499, comparePrice: 3999, stock: 180, rating: 4.7, numReviews: 289, description: "Professional knife set with wooden block. Sharp stainless steel blades. Ergonomic handles.", images: ["https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500", "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500", "https://images.unsplash.com/photo-1584990347449-39b4aa0c6d3c?w=500"], sku: "KIT005", brand: "SharpEdge", isFeatured: true },
  { name: "Food Storage Container Set", price: 1299, comparePrice: 2199, stock: 250, rating: 4.4, numReviews: 456, description: "Set of 10 airtight food storage containers. BPA-free plastic. Microwave safe.", images: ["https://images.unsplash.com/photo-1584990347449-39b4aa0c6d3c?w=500", "https://images.unsplash.com/photo-1565183928294-7d22f2d8c29b?w=500", "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500"], sku: "KIT006", brand: "FreshKeep", isFeatured: false },
  { name: "Pressure Cooker 5L", price: 2299, comparePrice: 3499, stock: 150, rating: 4.6, numReviews: 345, description: "Stainless steel pressure cooker. Induction compatible. Safety valve. Easy to clean.", images: ["https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500", "https://images.unsplash.com/photo-1584990347449-39b4aa0c6d3c?w=500", "https://images.unsplash.com/photo-1565183928294-7d22f2d8c29b?w=500"], sku: "KIT007", brand: "CookFast", isFeatured: true },
  { name: "Coffee Maker", price: 3999, comparePrice: 5999, stock: 100, rating: 4.7, numReviews: 234, description: "Automatic coffee maker with timer. 12-cup capacity. Keep-warm function.", images: ["https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500", "https://images.unsplash.com/photo-1585515320310-259814833e62?w=500", "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500"], sku: "KIT008", brand: "BrewMaster", isFeatured: false },
  { name: "Spice Rack Organizer", price: 899, comparePrice: 1499, stock: 200, rating: 4.5, numReviews: 289, description: "Wall-mounted spice rack with 16 containers. Space-saving design. Easy to install.", images: ["https://images.unsplash.com/photo-1584990347449-39b4aa0c6d3c?w=500", "https://images.unsplash.com/photo-1565183928294-7d22f2d8c29b?w=500", "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500"], sku: "KIT009", brand: "OrganizePro", isFeatured: false },
  { name: "Blender 600W", price: 2499, comparePrice: 3999, stock: 180, rating: 4.6, numReviews: 345, description: "High-speed blender for smoothies and shakes. Stainless steel blades. 1.5L capacity.", images: ["https://images.unsplash.com/photo-1585515320310-259814833e62?w=500", "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500", "https://images.unsplash.com/photo-1584990347449-39b4aa0c6d3c?w=500"], sku: "KIT010", brand: "BlendMax", isFeatured: true },
];

for (let i = 11; i <= 100; i++) {
  const items = ["Toaster", "Microwave", "Rice Cooker", "Chopping Board", "Measuring Cups", "Colander", "Peeler", "Grater", "Tongs", "Ladle"];
  const item = items[i % 10];
  kitchenProducts.push({
    name: `${item} Premium ${i}`,
    price: Math.floor(Math.random() * 4000) + 500,
    comparePrice: Math.floor(Math.random() * 6000) + 2000,
    stock: Math.floor(Math.random() * 200) + 50,
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    numReviews: Math.floor(Math.random() * 500) + 100,
    description: `High-quality ${item.toLowerCase()} for modern kitchens. Durable and easy to use. Essential kitchen tool.`,
    images: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500",
      "https://images.unsplash.com/photo-1584990347449-39b4aa0c6d3c?w=500",
      "https://images.unsplash.com/photo-1565183928294-7d22f2d8c29b?w=500"
    ],
    sku: `KIT${String(i).padStart(3, '0')}`,
    brand: ["ChefPro", "KitchenMaster", "CookEase", "HomeChef", "CulinaryPro"][i % 5],
    isFeatured: i % 9 === 0
  });
}

db.products.insertMany(kitchenProducts.map(p => ({
  ...p,
  category: kitchenId,
  slug: p.name.toLowerCase().replace(/\s+/g, '-'),
  isActive: true,
  tags: ["kitchen", "dining"],
  createdAt: new Date(),
  updatedAt: new Date()
})));

print(`✅ ${kitchenProducts.length} Kitchen products inserted!`);

// Final summary
const totalProducts = beautyProducts.length + clothingProducts.length + sportsProducts.length + 
                      electronicsProducts.length + decorationProducts.length + kitchenProducts.length;

print("\n╔════════════════════════════════════════════════════════╗");
print("║                                                        ║");
print("║     ✅ MEGA PRODUCT DATABASE CREATED SUCCESSFULLY!     ║");
print("║                                                        ║");
print("╚════════════════════════════════════════════════════════╝\n");
print(`📊 Total Products: ${totalProducts}`);
print(`📦 Beauty & Personal Care: ${beautyProducts.length}`);
print(`👕 Fashion & Clothing: ${clothingProducts.length}`);
print(`⚽ Sports & Fitness: ${sportsProducts.length}`);
print(`💻 Electronics & Gadgets: ${electronicsProducts.length}`);
print(`🏠 Home Decoration: ${decorationProducts.length}`);
print(`🍳 Kitchen & Dining: ${kitchenProducts.length}`);
print("\n✨ All products have:");
print("   • Indian Rupee (₹) pricing");
print("   • 3 product images from Unsplash");
print("   • Ratings and reviews");
print("   • Detailed descriptions");
print("   • Stock information");
print("   • Brand names");
print("   • Featured tags");
print("\n🎉 Ready to use! Refresh your website to see all products!");
