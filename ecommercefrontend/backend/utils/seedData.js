const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');

dotenv.config({ path: __dirname + '/../.env' });

const categories = [
    { name: 'Electronics', description: 'Gadgets, devices & accessories', image: { public_id: 'cat_elec', url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop' } },
    { name: 'Fashion', description: 'Clothing, shoes & accessories', image: { public_id: 'cat_fash', url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop' } },
    { name: 'Home & Kitchen', description: 'Furniture, appliances & decor', image: { public_id: 'cat_home', url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop' } },
    { name: 'Books', description: 'Fiction, non-fiction & academic', image: { public_id: 'cat_book', url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop' } },
    { name: 'Sports & Outdoors', description: 'Sports equipment & outdoor gear', image: { public_id: 'cat_sport', url: 'https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=400&h=400&fit=crop' } },
    { name: 'Beauty & Health', description: 'Skincare, makeup & health products', image: { public_id: 'cat_beauty', url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop' } },
    { name: 'Toys & Games', description: 'Toys, board games & puzzles', image: { public_id: 'cat_toys', url: 'https://images.unsplash.com/photo-1558060318-c1f3e0af7f26?w=400&h=400&fit=crop' } },
    { name: 'Automotive', description: 'Car & bike accessories', image: { public_id: 'cat_auto', url: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop' } },
];

// Unsplash image pool per category index
const imagePool = {
    0: [ // Electronics
        'photo-1498049794561-7780e7231661', 'photo-1695048133142-1a20484d2569', 'photo-1592286927505-1def25115558',
        'photo-1510557880182-3d4d3cba35a5', 'photo-1610945265064-0e34e5519bbf', 'photo-1585060544812-6b45742d762f',
        'photo-1618366712010-f4ae9c647dcb', 'photo-1583394838336-acd977736f90', 'photo-1505740420928-5e560c06d30e',
        'photo-1517336714731-489689fd1ca8', 'photo-1611186871348-b1ce696e52c9', 'photo-1541807084-5c52b6b3adef',
        'photo-1516035069371-29a1b244cc32', 'photo-1502920917128-1aa500764cbd', 'photo-1593359677879-a4bb92f829d1',
        'photo-1546868871-af0de0ae72be', 'photo-1434493789847-2f02dc6ca35d', 'photo-1556656793-08538906a9f8',
        'photo-1575311373937-040b8e1fd5b6', 'photo-1508685096489-7aacd43bd3b1',
    ],
    1: [ // Fashion
        'photo-1542291026-7eec264c27ff', 'photo-1600269452121-4f2416e55c28', 'photo-1595950653106-6c9ebd614d3a',
        'photo-1542272604-787c3835535d', 'photo-1541099649105-f69ad21f3246', 'photo-1604176354204-9268737828e4',
        'photo-1572635196237-14b3f281503f', 'photo-1511499767150-a48a237f0083', 'photo-1608231387042-66d1773070a5',
        'photo-1606107557195-0e29a4b5b4aa', 'photo-1539185441755-769473a23570', 'photo-1523275335684-37898b6baf30',
    ],
    2: [ // Home & Kitchen
        'photo-1556909114-f6e7ad7d3136', 'photo-1558317374-067fb5f30001', 'photo-1585771724684-38269d6639fd',
        'photo-1585515320310-259814833e62', 'photo-1556228578-0d85b1a4d571', 'photo-1583847268964-b28dc8f51f92',
        'photo-1540574163026-643ea20ade25', 'photo-1555041469-a586c61ea9bc', 'photo-1524758631624-e2822e304c36',
    ],
    3: [ // Books
        'photo-1544947950-fa07a98d237f', 'photo-1512820790803-83ca734da794', 'photo-1495446815901-a7297e633e8d',
        'photo-1497633762265-9d179a990aa6', 'photo-1543002588-bfa74002ed7e', 'photo-1532012197267-da84d127e765',
    ],
    4: [ // Sports
        'photo-1461896836934-bd45ba8fcf9b', 'photo-1601925260368-ae2f83cf8b7f', 'photo-1544367567-0f2fcb009e0b',
        'photo-1571019614242-c5c5dee9f50b', 'photo-1517649763962-0c623066013b', 'photo-1552674605-db6ffd4facb5',
    ],
    5: [ // Beauty
        'photo-1620916566398-39f1143ab7be', 'photo-1556228578-0d85b1a4d571', 'photo-1596462502278-27bfdc403348',
        'photo-1571781926291-c477ebfd024b', 'photo-1522335789203-aabd1fc54bc9', 'photo-1512496015851-a90fb38ba796',
    ],
    6: [ // Toys
        'photo-1606144042614-b2417e99c4e3', 'photo-1621259182978-fbf93132d53d', 'photo-1558060318-c1f3e0af7f26',
        'photo-1587654780291-39c9404d7dd0', 'photo-1558618666-fcd25c85f82e', 'photo-1566576912321-d58ddd7a6088',
    ],
    7: [ // Automotive
        'photo-1492144534655-ae79c964c9d7', 'photo-1503376780353-7e6692767b70', 'photo-1494976388531-d1058494cdd8',
        'photo-1541348263662-e068662d82af', 'photo-1511919884226-fd3cad34687c', 'photo-1618843479313-40f8afb4b4d8',
    ],
};

// Product templates per category
const productTemplates = [
    // 0: Electronics (20 products)
    [
        { name: 'Apple iPhone 15 Pro Max 256GB', brand: 'Apple', price: 159900, dp: 149900, tags: ['smartphone', 'apple'], hl: ['A17 Pro Chip', '48MP Camera', 'Titanium', 'USB-C'] },
        { name: 'Samsung Galaxy S24 Ultra 512GB', brand: 'Samsung', price: 139999, dp: 124999, tags: ['smartphone', 'samsung'], hl: ['Galaxy AI', 'S Pen', '200MP Camera', 'Titanium'] },
        { name: 'Sony WH-1000XM5 Wireless Headphones', brand: 'Sony', price: 29990, dp: 24990, tags: ['headphones', 'wireless'], hl: ['Noise Cancellation', '30hr Battery', 'Hi-Res Audio', 'Multipoint'] },
        { name: 'MacBook Pro 16" M3 Pro', brand: 'Apple', price: 249900, dp: 239900, tags: ['laptop', 'apple'], hl: ['M3 Pro Chip', '22hr Battery', 'Liquid Retina XDR', '18GB RAM'] },
        { name: 'Canon EOS R6 Mark II Camera', brand: 'Canon', price: 189990, dp: 169990, tags: ['camera', 'photography'], hl: ['24.2MP Full-Frame', '4K 60fps', '40fps Shooting', 'IBIS'] },
        { name: 'Apple Watch Series 9 GPS 45mm', brand: 'Apple', price: 44900, dp: 39900, tags: ['smartwatch', 'wearable'], hl: ['S9 Chip', 'Double Tap', '2000-nit Display', 'Health Sensors'] },
        { name: 'Samsung 65" QLED 4K Smart TV', brand: 'Samsung', price: 89990, dp: 74990, tags: ['tv', 'smart-tv'], hl: ['Quantum Dot', '4K', 'Object Tracking Sound', 'Smart Hub'] },
        { name: 'Sony PlayStation 5 Console', brand: 'Sony', price: 49990, dp: 44990, tags: ['gaming', 'console'], hl: ['4K Gaming', 'Ray Tracing', 'SSD Storage', 'DualSense'] },
        { name: 'iPad Air M2 11-inch 256GB', brand: 'Apple', price: 74900, dp: 69900, tags: ['tablet', 'apple'], hl: ['M2 Chip', 'Liquid Retina', 'Apple Pencil Pro', 'WiFi 6E'] },
        { name: 'Bose QuietComfort Ultra Earbuds', brand: 'Bose', price: 24990, dp: 21990, tags: ['earbuds', 'wireless'], hl: ['Immersive Audio', 'CustomTune', '6hr Battery', 'ANC'] },
        { name: 'Dell XPS 15 Laptop i7 16GB', brand: 'Dell', price: 169990, dp: 149990, tags: ['laptop', 'dell'], hl: ['Intel i7', 'OLED Display', '16GB RAM', '512GB SSD'] },
        { name: 'GoPro Hero 12 Black', brand: 'GoPro', price: 44990, dp: 39990, tags: ['camera', 'action'], hl: ['5.3K Video', 'HyperSmooth 6', 'Waterproof', 'GPS'] },
        { name: 'Nintendo Switch OLED Model', brand: 'Nintendo', price: 34990, dp: 29990, tags: ['gaming', 'portable'], hl: ['7" OLED Screen', '64GB Storage', 'Enhanced Audio', 'Wide Stand'] },
        { name: 'Samsung Galaxy Tab S9 FE', brand: 'Samsung', price: 44999, dp: 36999, tags: ['tablet', 'samsung'], hl: ['10.9" Display', 'S Pen Included', 'IP68 Rating', '128GB'] },
        { name: 'JBL Charge 5 Bluetooth Speaker', brand: 'JBL', price: 14999, dp: 11999, tags: ['speaker', 'portable'], hl: ['20hr Battery', 'IP67 Waterproof', 'Powerbank', 'JBL Pro Sound'] },
        { name: 'Logitech MX Master 3S Mouse', brand: 'Logitech', price: 9995, dp: 7995, tags: ['mouse', 'productivity'], hl: ['8K DPI', 'Quiet Clicks', 'USB-C', 'Multi-Device'] },
        { name: 'Apple AirPods Pro 2nd Gen', brand: 'Apple', price: 24900, dp: 22900, tags: ['earbuds', 'apple'], hl: ['Active NC', 'Adaptive Audio', 'USB-C', '6hr Battery'] },
        { name: 'Fitbit Charge 6 Fitness Tracker', brand: 'Fitbit', price: 14999, dp: 11999, tags: ['fitness', 'wearable'], hl: ['Built-in GPS', 'Heart Rate', '7-day Battery', 'Google Apps'] },
        { name: 'Razer BlackWidow V4 Keyboard', brand: 'Razer', price: 15999, dp: 12999, tags: ['keyboard', 'gaming'], hl: ['Green Switches', 'RGB', 'Media Keys', 'Wrist Rest'] },
        { name: 'TP-Link Deco XE75 Mesh WiFi 6E', brand: 'TP-Link', price: 24999, dp: 19999, tags: ['router', 'networking'], hl: ['WiFi 6E', '5400 Mbps', 'AI-Roaming', '3 Units'] },
    ],
    // 1: Fashion (15 products)
    [
        { name: 'Nike Air Jordan 1 Retro High OG', brand: 'Nike', price: 16995, dp: 13595, tags: ['shoes', 'sneakers'], hl: ['Premium Leather', 'Air-Sole', 'Iconic Design', 'Rubber Outsole'] },
        { name: "Levi's 501 Original Fit Jeans", brand: "Levi's", price: 4999, dp: 3499, tags: ['jeans', 'denim'], hl: ['100% Cotton', 'Button Fly', 'Straight Leg', 'Iconic Fit'] },
        { name: 'Ray-Ban Aviator Classic Sunglasses', brand: 'Ray-Ban', price: 8990, dp: 7490, tags: ['sunglasses', 'accessories'], hl: ['G-15 Lenses', 'Gold Frame', '100% UV', 'Iconic'] },
        { name: 'Adidas Ultraboost 23 Running Shoes', brand: 'Adidas', price: 16999, dp: 12999, tags: ['shoes', 'running'], hl: ['BOOST Midsole', 'Primeknit', 'Continental Rubber', 'Responsive'] },
        { name: 'Tommy Hilfiger Classic Polo Shirt', brand: 'Tommy Hilfiger', price: 3999, dp: 2799, tags: ['shirt', 'casual'], hl: ['100% Cotton', 'Regular Fit', 'Signature Flag', 'Breathable'] },
        { name: 'Puma RS-X Shoes', brand: 'Puma', price: 8999, dp: 6499, tags: ['shoes', 'lifestyle'], hl: ['RS Cushioning', 'Mesh Upper', 'Rubber Outsole', 'Retro Design'] },
        { name: 'Calvin Klein Slim Fit Dress Shirt', brand: 'Calvin Klein', price: 5499, dp: 3999, tags: ['shirt', 'formal'], hl: ['Non-Iron', 'Slim Fit', 'Spread Collar', 'Cotton Blend'] },
        { name: 'Zara Faux Leather Jacket', brand: 'Zara', price: 7990, dp: 5990, tags: ['jacket', 'outerwear'], hl: ['Faux Leather', 'Zip Closure', 'Lined', 'Modern Fit'] },
        { name: 'H&M Slim Fit Chinos', brand: 'H&M', price: 1999, dp: 1499, tags: ['pants', 'casual'], hl: ['Cotton Twill', 'Slim Fit', 'Stretch', 'Multiple Colors'] },
        { name: 'Under Armour Tech T-Shirt', brand: 'Under Armour', price: 2499, dp: 1799, tags: ['sportswear', 'tshirt'], hl: ['HeatGear', 'Anti-Odor', 'Quick Dry', 'Loose Fit'] },
        { name: 'Fossil Grant Chronograph Watch', brand: 'Fossil', price: 12995, dp: 8995, tags: ['watch', 'accessories'], hl: ['Chronograph', 'Leather Band', '44mm Case', 'Water Resistant'] },
        { name: 'Nike Dri-FIT Training Shorts', brand: 'Nike', price: 2495, dp: 1795, tags: ['shorts', 'sportswear'], hl: ['Dri-FIT', 'Elastic Waist', 'Side Pockets', 'Lightweight'] },
        { name: 'Gucci GG Marmont Belt', brand: 'Gucci', price: 35000, dp: 32000, tags: ['belt', 'luxury'], hl: ['Genuine Leather', 'Double G Buckle', '3cm Width', 'Made in Italy'] },
        { name: 'Woodland Leather Boots', brand: 'Woodland', price: 5495, dp: 4295, tags: ['boots', 'outdoor'], hl: ['Genuine Leather', 'Rubber Sole', 'Cushioned', 'Durable'] },
        { name: 'Allen Solly Formal Trousers', brand: 'Allen Solly', price: 2999, dp: 2099, tags: ['trousers', 'formal'], hl: ['Regular Fit', 'Flat Front', 'Polyester Blend', 'Wrinkle Free'] },
    ],
    // 2: Home & Kitchen (15 products)
    [
        { name: 'Dyson V15 Detect Vacuum Cleaner', brand: 'Dyson', price: 62900, dp: 54900, tags: ['vacuum', 'cleaning'], hl: ['Laser Detection', '60min Runtime', 'HEPA', 'LCD Screen'] },
        { name: 'Instant Pot Duo 7-in-1 Cooker', brand: 'Instant Pot', price: 9999, dp: 7999, tags: ['cooker', 'appliance'], hl: ['7-in-1', '13 Programs', 'Stainless Steel', 'Dishwasher Safe'] },
        { name: 'Philips Air Fryer XXL', brand: 'Philips', price: 14999, dp: 11999, tags: ['airfryer', 'cooking'], hl: ['XXL Capacity', 'Rapid Air', 'Digital Display', 'Dishwasher Safe'] },
        { name: 'iRobot Roomba i7+ Robot Vacuum', brand: 'iRobot', price: 49990, dp: 39990, tags: ['vacuum', 'smart-home'], hl: ['Auto Empty', 'Smart Mapping', 'Alexa', 'HEPA Filter'] },
        { name: 'KitchenAid Stand Mixer 5-Qt', brand: 'KitchenAid', price: 39990, dp: 34990, tags: ['mixer', 'baking'], hl: ['5-Qt Bowl', '10 Speeds', 'Tilt-Head', 'Die-Cast Metal'] },
        { name: 'Nespresso Vertuo Next Coffee Machine', brand: 'Nespresso', price: 15990, dp: 12990, tags: ['coffee', 'appliance'], hl: ['Centrifusion', '5 Cup Sizes', 'WiFi', '30sec Heat-up'] },
        { name: 'Prestige Electric Kettle 1.5L', brand: 'Prestige', price: 1299, dp: 999, tags: ['kettle', 'kitchen'], hl: ['1.5L Capacity', 'Auto Shut-off', 'SS Body', '1500W'] },
        { name: 'Havells Ceiling Fan 1200mm', brand: 'Havells', price: 2999, dp: 2399, tags: ['fan', 'home'], hl: ['1200mm Sweep', 'Energy Saver', '3 Blades', 'Dust Resistant'] },
        { name: 'Amazon Echo Dot 5th Gen', brand: 'Amazon', price: 4499, dp: 2999, tags: ['speaker', 'smart-home'], hl: ['Alexa Built-in', 'Improved Audio', 'Clock Display', 'Smart Hub'] },
        { name: 'Pigeon Stainless Steel Pressure Cooker 5L', brand: 'Pigeon', price: 1599, dp: 1199, tags: ['cooker', 'kitchen'], hl: ['5L Capacity', 'ISI Certified', 'SS Body', 'Dual Handle'] },
        { name: 'Wipro 9W Smart LED Bulb', brand: 'Wipro', price: 799, dp: 599, tags: ['lighting', 'smart-home'], hl: ['16M Colors', 'Voice Control', 'WiFi', 'No Hub Needed'] },
        { name: 'Milton Thermosteel Flask 1L', brand: 'Milton', price: 899, dp: 699, tags: ['flask', 'kitchen'], hl: ['1L Capacity', '24hr Hot/Cold', 'SS Body', 'Leak Proof'] },
        { name: 'Borosil Glass Mixing Bowl Set', brand: 'Borosil', price: 1499, dp: 1099, tags: ['bowls', 'kitchen'], hl: ['Set of 3', 'Borosilicate Glass', 'Microwave Safe', 'Lid Included'] },
        { name: 'Urban Ladder Solid Wood Coffee Table', brand: 'Urban Ladder', price: 12999, dp: 9999, tags: ['furniture', 'table'], hl: ['Sheesham Wood', 'Mahogany Finish', 'Assembly Included', 'Storage'] },
        { name: 'Crompton Greaves Tower Fan', brand: 'Crompton', price: 4999, dp: 3999, tags: ['fan', 'cooling'], hl: ['Tower Design', '3 Speed', 'Timer', 'Oscillation'] },
    ],
    // 3: Books (12 products)
    [
        { name: 'Atomic Habits by James Clear', brand: 'Penguin', price: 599, dp: 399, tags: ['self-help', 'bestseller'], hl: ['#1 NYT Bestseller', 'Practical Framework', 'Science-backed', 'Easy Read'] },
        { name: 'The Psychology of Money by Morgan Housel', brand: 'Jaico', price: 399, dp: 299, tags: ['finance', 'bestseller'], hl: ['19 Stories', 'Timeless Lessons', 'Easy Read', 'Award Winner'] },
        { name: 'Sapiens by Yuval Noah Harari', brand: 'Vintage', price: 499, dp: 349, tags: ['history', 'non-fiction'], hl: ['Global Bestseller', 'History of Humankind', 'Thought-provoking', 'Illustrated'] },
        { name: 'Rich Dad Poor Dad by Robert Kiyosaki', brand: 'Plata', price: 399, dp: 299, tags: ['finance', 'self-help'], hl: ['#1 Finance Book', 'Financial Literacy', 'Easy Read', 'Classic'] },
        { name: 'The Alchemist by Paulo Coelho', brand: 'HarperOne', price: 350, dp: 250, tags: ['fiction', 'classic'], hl: ['65M+ Copies Sold', 'Inspirational', 'Classic', 'Translated 80 Languages'] },
        { name: 'Think and Grow Rich by Napoleon Hill', brand: 'Fingerprint', price: 199, dp: 149, tags: ['self-help', 'classic'], hl: ['100M+ Copies Sold', '13 Principles', 'Classic', 'Motivational'] },
        { name: 'Deep Work by Cal Newport', brand: 'Grand Central', price: 499, dp: 399, tags: ['productivity', 'self-help'], hl: ['Focus Strategies', 'Productivity', 'Research-backed', 'Actionable'] },
        { name: 'Ikigai by Hector Garcia', brand: 'Penguin', price: 350, dp: 249, tags: ['self-help', 'philosophy'], hl: ['Japanese Secret', 'Longevity', 'Purpose', 'Practical Tips'] },
        { name: "Harry Potter Box Set (7 Books)", brand: 'Bloomsbury', price: 4999, dp: 3499, tags: ['fiction', 'fantasy'], hl: ['Complete Set', '7 Books', 'Collector Edition', 'J.K. Rowling'] },
        { name: 'The Subtle Art of Not Giving a F*ck', brand: 'HarperOne', price: 499, dp: 349, tags: ['self-help', 'bestseller'], hl: ['Counterintuitive', 'Honest', 'NYT Bestseller', 'Mark Manson'] },
        { name: 'Zero to One by Peter Thiel', brand: 'Currency', price: 499, dp: 399, tags: ['business', 'startup'], hl: ['Startup Guide', 'Innovation', 'Peter Thiel', 'Future Thinking'] },
        { name: 'Shoe Dog by Phil Knight', brand: 'Scribner', price: 599, dp: 449, tags: ['biography', 'business'], hl: ['Nike Story', 'Memoir', 'Inspiring', 'Phil Knight'] },
    ],
    // 4: Sports & Outdoors (12 products)
    [
        { name: 'Premium Yoga Mat with Alignment Lines', brand: 'ProFit', price: 2499, dp: 1799, tags: ['yoga', 'fitness'], hl: ['6mm Thick', 'Alignment Lines', 'Non-Slip', 'Eco-Friendly'] },
        { name: 'Nivia Storm Football Size 5', brand: 'Nivia', price: 899, dp: 649, tags: ['football', 'sports'], hl: ['Size 5', 'Machine Stitched', 'PVC', 'Official Size'] },
        { name: 'Yonex Nanoray Light 18i Racket', brand: 'Yonex', price: 2990, dp: 2290, tags: ['badminton', 'racket'], hl: ['Graphite Frame', 'Isometric Head', '77g', 'Built-in T-Joint'] },
        { name: 'Boldfit Resistance Bands Set', brand: 'Boldfit', price: 999, dp: 699, tags: ['fitness', 'bands'], hl: ['Set of 5', 'Natural Latex', 'Color Coded', 'Carry Bag'] },
        { name: 'Decathlon Quechua 20L Hiking Backpack', brand: 'Decathlon', price: 1499, dp: 1199, tags: ['backpack', 'hiking'], hl: ['20L Volume', 'Water Repellent', '10 Year Warranty', 'Rain Cover'] },
        { name: 'Cosco Cricket Bat Kashmir Willow', brand: 'Cosco', price: 1999, dp: 1499, tags: ['cricket', 'bat'], hl: ['Kashmir Willow', 'Full Size', 'Cane Handle', 'Oil Finish'] },
        { name: 'PowerMax Treadmill 2HP', brand: 'PowerMax', price: 29999, dp: 24999, tags: ['treadmill', 'cardio'], hl: ['2HP Motor', '12 km/h', 'Foldable', 'Heart Rate Sensor'] },
        { name: 'Strauss Adjustable Dumbbell Set 20kg', brand: 'Strauss', price: 3499, dp: 2799, tags: ['weights', 'strength'], hl: ['20kg Total', 'PVC Coated', 'Chrome Rod', 'Anti-Roll'] },
        { name: 'Wildcraft Unisex Trekking Shoes', brand: 'Wildcraft', price: 3999, dp: 2999, tags: ['shoes', 'trekking'], hl: ['All-Terrain', 'Waterproof', 'Vibram Sole', 'Ankle Support'] },
        { name: 'Vector X Speed Roller Skates', brand: 'Vector X', price: 2499, dp: 1799, tags: ['skating', 'outdoor'], hl: ['ABEC-7 Bearings', 'PU Wheels', 'Adjustable', 'Breathable'] },
        { name: 'Burn Gym Gloves with Wrist Wrap', brand: 'Burn', price: 599, dp: 449, tags: ['gym', 'accessories'], hl: ['Leather Palm', 'Wrist Wrap', 'Breathable Mesh', 'Anti-Slip'] },
        { name: 'Speedo Swim Goggles Anti-Fog', brand: 'Speedo', price: 1299, dp: 999, tags: ['swimming', 'goggles'], hl: ['Anti-Fog', 'UV Protection', 'Adjustable', 'Silicone Seal'] },
    ],
    // 5: Beauty & Health (12 products)
    [
        { name: 'The Ordinary Niacinamide 10% + Zinc 1%', brand: 'The Ordinary', price: 590, dp: 490, tags: ['skincare', 'serum'], hl: ['Niacinamide 10%', 'Zinc PCA 1%', 'Oil Control', 'Vegan'] },
        { name: "L'Oreal Paris Revitalift Serum", brand: "L'Oreal", price: 899, dp: 699, tags: ['skincare', 'anti-aging'], hl: ['Hyaluronic Acid', 'Anti-Wrinkle', 'Dermatologist Tested', 'SPF'] },
        { name: 'Maybelline Fit Me Foundation', brand: 'Maybelline', price: 549, dp: 449, tags: ['makeup', 'foundation'], hl: ['Matte + Poreless', 'SPF 22', 'Oil-Free', '18 Shades'] },
        { name: 'Lakme Absolute Matte Lipstick', brand: 'Lakme', price: 750, dp: 599, tags: ['makeup', 'lipstick'], hl: ['Matte Finish', 'Long Lasting', 'Moisturizing', '15 Shades'] },
        { name: 'Philips BT3211 Beard Trimmer', brand: 'Philips', price: 1795, dp: 1295, tags: ['grooming', 'trimmer'], hl: ['10 Settings', 'Lift & Trim', 'USB Charging', '60min Runtime'] },
        { name: 'Cetaphil Gentle Skin Cleanser 500ml', brand: 'Cetaphil', price: 899, dp: 749, tags: ['skincare', 'cleanser'], hl: ['Gentle Formula', 'All Skin Types', 'Soap Free', 'Dermatologist'] },
        { name: 'Biotique Bio Cucumber Toner 120ml', brand: 'Biotique', price: 199, dp: 149, tags: ['skincare', 'toner'], hl: ['Cucumber Extract', 'Pore Tightening', 'Alcohol-Free', 'Ayurvedic'] },
        { name: 'Nivea Body Lotion Cocoa Butter 400ml', brand: 'Nivea', price: 499, dp: 399, tags: ['bodycare', 'lotion'], hl: ['Cocoa Butter', 'Deep Moisture', '48hr Care', '400ml'] },
        { name: 'Forest Essentials Vitamin C Serum', brand: 'Forest Essentials', price: 2875, dp: 2450, tags: ['skincare', 'luxury'], hl: ['Vitamin C', 'Brightening', 'Ayurvedic', 'Glass Bottle'] },
        { name: 'Head & Shoulders Cool Menthol Shampoo 650ml', brand: 'Head & Shoulders', price: 499, dp: 399, tags: ['haircare', 'shampoo'], hl: ['Anti-Dandruff', 'Cool Menthol', '650ml', 'Derma Tested'] },
        { name: 'Himalaya Neem Face Wash 200ml', brand: 'Himalaya', price: 249, dp: 199, tags: ['skincare', 'facewash'], hl: ['Neem & Turmeric', 'Soap Free', 'Herbal', 'For Oily Skin'] },
        { name: 'Gillette Mach3 Turbo Razor', brand: 'Gillette', price: 599, dp: 449, tags: ['grooming', 'razor'], hl: ['3 Blades', 'Turbo Cut', 'Lubrication Strip', 'Precision Trimmer'] },
    ],
    // 6: Toys & Games (7 products)
    [
        { name: 'LEGO Technic Lamborghini Sián FKP 37', brand: 'LEGO', price: 34999, dp: 29999, tags: ['lego', 'collectible'], hl: ['3696 Pieces', 'Moving V12', 'Working Steering', 'Display Model'] },
        { name: 'PlayStation 5 DualSense Controller', brand: 'Sony', price: 5990, dp: 4990, tags: ['gaming', 'controller'], hl: ['Haptic Feedback', 'Adaptive Triggers', 'Built-in Mic', 'USB-C'] },
        { name: 'Monopoly Classic Board Game', brand: 'Hasbro', price: 999, dp: 749, tags: ['board-game', 'family'], hl: ['Classic Edition', '2-6 Players', 'All Ages', 'Token Pieces'] },
        { name: 'Hot Wheels 20-Car Gift Pack', brand: 'Mattel', price: 1499, dp: 1099, tags: ['cars', 'toy'], hl: ['20 Cars', 'Die-Cast', 'Authentic Designs', 'Collectible'] },
        { name: 'Rubik\'s Cube 3x3 Speed Cube', brand: "Rubik's", price: 499, dp: 349, tags: ['puzzle', 'brain-teaser'], hl: ['Official 3x3', 'Speed Cube', 'Smooth Turning', 'Classic'] },
        { name: 'Nerf Elite 2.0 Commander Blaster', brand: 'Nerf', price: 1999, dp: 1499, tags: ['blaster', 'outdoor'], hl: ['12-Dart Drum', '90ft Range', 'Slam Fire', 'Tactical Rail'] },
        { name: 'UNO Card Game Original', brand: 'Mattel', price: 199, dp: 149, tags: ['card-game', 'family'], hl: ['108 Cards', '2-10 Players', 'Classic Rules', 'Portable'] },
    ],
    // 7: Automotive (7 products)
    [
        { name: 'Bosch Car Battery 12V 44Ah', brand: 'Bosch', price: 5999, dp: 4999, tags: ['battery', 'car'], hl: ['12V 44Ah', 'Maintenance Free', '5 Year Warranty', 'High CCA'] },
        { name: '3M Car Care Kit Premium', brand: '3M', price: 2499, dp: 1999, tags: ['car-care', 'kit'], hl: ['Shampoo + Wax + Polish', 'Dashboard Cleaner', 'Microfiber Cloth', 'Complete Kit'] },
        { name: 'Philips H4 Crystal Vision Headlight Bulbs', brand: 'Philips', price: 999, dp: 799, tags: ['headlight', 'bulbs'], hl: ['Crystal White', '4300K', 'Set of 2', 'UV Resistant'] },
        { name: 'Ceat SecuraDrive Tyre 185/65 R15', brand: 'Ceat', price: 4999, dp: 4299, tags: ['tyre', 'car'], hl: ['185/65 R15', 'Wet Grip', 'Low Noise', 'Fuel Efficient'] },
        { name: 'Minda Horn Set for Cars', brand: 'Minda', price: 699, dp: 549, tags: ['horn', 'car'], hl: ['Set of 2', '12V', 'Loud & Clear', 'Easy Install'] },
        { name: 'Vega Bolt Full Face Helmet', brand: 'Vega', price: 1499, dp: 1099, tags: ['helmet', 'bike'], hl: ['ISI Certified', 'Aerodynamic', 'Scratch Resistant Visor', 'Ventilation'] },
        { name: 'Amaron Black Car Battery 12V 35Ah', brand: 'Amaron', price: 4499, dp: 3799, tags: ['battery', 'car'], hl: ['12V 35Ah', 'Zero Maintenance', '36 Month Warranty', 'SilvenX Alloy'] },
    ],
];

const descriptions = {
    0: 'Premium electronics device with cutting-edge technology, superior build quality, and exceptional performance for everyday use.',
    1: 'Stylish and comfortable fashion item crafted from premium materials with attention to detail and modern design aesthetics.',
    2: 'High-quality home and kitchen product designed to make your daily life easier with durable construction and smart features.',
    3: 'A must-read book that has captivated millions of readers worldwide with its powerful insights and engaging narrative.',
    4: 'Professional-grade sports and outdoor equipment built for performance, durability, and an active lifestyle.',
    5: 'Dermatologist-tested beauty and health product formulated with effective ingredients for visible results and daily care.',
    6: 'Fun and engaging toy or game perfect for all ages, encouraging creativity, learning, and hours of entertainment.',
    7: 'Reliable automotive accessory engineered for performance, safety, and long-lasting durability on the road.',
};

function getImages(catIdx, productIdx) {
    const pool = imagePool[catIdx];
    const i1 = productIdx % pool.length;
    const i2 = (productIdx + 1) % pool.length;
    const base = 'https://images.unsplash.com/';
    return [
        { public_id: `p${catIdx}_${productIdx}_1`, url: `${base}${pool[i1]}?w=500&h=500&fit=crop` },
        { public_id: `p${catIdx}_${productIdx}_2`, url: `${base}${pool[i2]}?w=500&h=500&fit=crop` },
    ];
}

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB');

        await User.deleteMany({});
        await Category.deleteMany({});
        await Product.deleteMany({});
        console.log('🗑️  Cleared existing data');

        const admin = await User.create({ name: 'Admin User', email: 'admin@ecommerce.com', password: 'admin123', role: 'admin' });
        const seller = await User.create({ name: 'Seller One', email: 'seller@ecommerce.com', password: 'seller123', role: 'seller' });
        await User.create({ name: 'Test User', email: 'user@ecommerce.com', password: 'user123', role: 'user' });
        console.log('👤 Users created');

        const createdCategories = [];
        for (const cat of categories) {
            createdCategories.push(await Category.create(cat));
        }
        console.log('📂 Categories created');

        const allProducts = [];
        for (let catIdx = 0; catIdx < productTemplates.length; catIdx++) {
            const templates = productTemplates[catIdx];
            for (let pIdx = 0; pIdx < templates.length; pIdx++) {
                const t = templates[pIdx];
                allProducts.push({
                    name: t.name,
                    description: `${t.name}. ${descriptions[catIdx]}`,
                    highlights: t.hl,
                    price: t.price,
                    discountPrice: t.dp,
                    images: getImages(catIdx, pIdx),
                    category: createdCategories[catIdx]._id,
                    seller: seller._id,
                    stock: Math.floor(Math.random() * 200) + 10,
                    brand: t.brand,
                    ratings: +(3.5 + Math.random() * 1.5).toFixed(1),
                    numReviews: Math.floor(Math.random() * 2000) + 50,
                    isFeatured: pIdx < 3,
                    tags: t.tags,
                });
            }
        }

        await Product.insertMany(allProducts);
        console.log(`📦 ${allProducts.length} products created`);
        console.log('\n✅ Database seeded successfully!');
        console.log('\n📋 Test Accounts:');
        console.log('   Admin: admin@ecommerce.com / admin123');
        console.log('   Seller: seller@ecommerce.com / seller123');
        console.log('   User: user@ecommerce.com / user123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seed error:', error);
        process.exit(1);
    }
};

seedDB();
