-- Use the database
USE furniture_store;

-- Clear existing data
DELETE FROM explore_more;
DELETE FROM about_us;
DELETE FROM customer_reviews;
DELETE FROM categories;
DELETE FROM shop_by_room;
DELETE FROM why_choose_us;
DELETE FROM new_collections;

-- Insert New Collections data
INSERT INTO new_collections (name, price, discount, shipping_time, image_path) VALUES
('Luxury Leather Sofa', 1299.99, 15.00, '2-3 days', '/assets/new-collections/sofa.jpg'),
('Modern Coffee Table', 599.99, 10.00, '1-2 days', '/assets/new-collections/table.jpg'),
('Elegant Bed Frame', 899.99, 20.00, '3-4 days', '/assets/comfortable-gray-bed-isolated-on-transparent-background-png 1.png'),
('Office Chair', 299.99, 5.00, '1-2 days', '/assets/new-collections/chair.jpg'),
('Dining Table Set', 799.99, 12.00, '2-3 days', '/assets/8-Living-Room-Furniture-Ideas-for-Your-New-Home 1.png'),
('Decorative Lamp', 199.99, 8.00, '1 day', '/assets/new-collections/lamp.jpg'),
('Rattan Outdoor Set', 699.99, 18.00, '3-5 days', '/assets/comfortable-rattan-furniture-elegant-outdoor-seating-free-png 1.png'),
('Luxury Bed Set', 1199.99, 25.00, '4-6 days', '/assets/opulent-black-bed-adorned-with-luxurious-dark-bedding-and-contrasting-white-pillows-offering-a-sophisticated-bedroom-aesthetic-double-bed-on-transparent-background-front-view-ai-generated-png 1.png');

-- Insert Why Choose Us data
INSERT INTO why_choose_us (title, description, image_path) VALUES
('Fast Delivery', 'Get your furniture delivered within 2-3 business days with our premium delivery service.', '/assets/why choose us/fast delivery.jpg'),
('Premium Quality', 'Every piece comes with our 5-year quality guarantee and lifetime customer support.', '/assets/why choose us/sofa.jpg'),
('Affordable Prices', 'Competitive pricing with regular discounts and seasonal sales on premium furniture.', '/assets/why choose us/hq720 1.png'),
('Expert Setup', 'Professional installation and setup service available for all furniture purchases.', '/assets/why choose us/lamp.jpg'),
('Luxury Materials', 'Only the finest materials and craftsmanship in every piece we create.', '/assets/why choose us/vertical-wood-samples-arranged-to-showcase-diverse-natural-textures-photo 1.png');

-- Insert Shop by Room data
INSERT INTO shop_by_room (name, description, image_path) VALUES
('Living Room', 'Transform your living space with our curated collection of sofas, coffee tables, and entertainment units.', '/assets/rooms/living.jpg'),
('Bedroom', 'Create your perfect sanctuary with our range of beds, wardrobes, and bedroom furniture.', '/assets/rooms/bedroom.jpg'),
('Dining Room', 'Host memorable meals with our elegant dining tables, chairs, and dining room accessories.', '/assets/rooms/dining.jpg'),
('Coffee Corner', 'Perfect spot for your morning coffee with our stylish coffee tables and seating.', '/assets/rooms/coffee-table.jpg'),
('Modern Living', 'Contemporary furniture pieces for the modern lifestyle.', '/assets/rooms/8-Living-Room-Furniture-Ideas-for-Your-New-Home 1.png'),
('Premium Collection', 'Exclusive furniture pieces for the discerning customer.', '/assets/rooms/32 1.png');

-- Insert Categories data
INSERT INTO categories (name, tagline, image_path) VALUES
('Study Tables', 'Perfect workspace solutions for productivity and comfort.', '/assets/categories/tables.jpg'),
('Office Chairs', 'Ergonomic chairs designed for long hours of comfortable work.', '/assets/categories/chair.jpg'),
('Pooja Units', 'Sacred spaces designed with traditional elegance and modern functionality.', '/assets/categories/pooja.jpg'),
('Luxury Sofas', 'Comfortable and stylish seating solutions for every home.', '/assets/categories/luxary sofa.jpg'),
('Lighting', 'Illuminate your spaces with our premium lighting collection.', '/assets/categories/lighting.jpg'),
('Beds', 'Comfortable and elegant beds for a perfect night\'s sleep.', '/assets/categories/bed.jpg'),
('Computer Desks', 'Modern computer desks for your home office.', '/assets/categories/computer.jpg'),
('Wall Shelves', 'Floating shelves and wall storage solutions.', '/assets/categories/freeliving-wooden-wall-shelves-for-living-room-floating-book-rack-furniture-for-study-room-wall-decor-shelf-for-home-decor-3-tiers-standard-size-product-images-orvkokxtwvb-p604045567-0-202308231402 1.png'),
('Modern Closets', 'Spacious and organized closet solutions.', '/assets/categories/modern-closet-top-view-full-length-isolate-on-transparent-background-png 1.png');

-- Insert Customer Reviews data
INSERT INTO customer_reviews (name, rating, feedback, avatar_path) VALUES
('Sarah Johnson', 5, 'Absolutely love my new sofa! The quality is exceptional and delivery was super fast. Highly recommend!', '/assets/reviews/user1.jpg'),
('Michael Chen', 5, 'Great experience from start to finish. The team was professional and the furniture exceeded my expectations.', '/assets/reviews/user2.jpg'),
('Emily Davis', 5, 'Beautiful furniture that transformed my living room. The customer service was outstanding throughout the process.', '/assets/reviews/user3.jpg');

-- Insert About Us data
INSERT INTO about_us (title, description, image_path) VALUES
('About Our Furniture Store', 'We are passionate about creating beautiful, functional, and affordable furniture that transforms your living spaces. With over 10 years of experience in the furniture industry, we bring you the finest collection of home and office furniture.', '/assets/about us/setup.jpg');

-- Insert Explore More data
INSERT INTO explore_more (title, description, image_path, button_text, button_link) VALUES
('Redefine Your Space', 'Discover our exclusive collection of premium furniture that will completely transform your living experience. From modern minimalism to classic elegance, we have something for every taste and budget.', '/assets/redefine.jpg', 'Explore Collection', '/shop-by-categories');