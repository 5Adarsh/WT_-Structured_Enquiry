const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Property = require('../models/Property');

// Load environment variables
dotenv.config();

// Sample property data for testing
const sampleProperties = [
  // Apartments
  {
    title: 'Luxury Downtown Apartment',
    description: 'Beautiful 2-bedroom apartment in the heart of downtown with modern amenities, floor-to-ceiling windows, and stunning city views. Features include granite countertops, stainless steel appliances, and in-unit laundry.',
    price: 350000,
    location: 'New York, NY',
    propertyType: 'Apartment',
    status: 'Available',
    area: 1200,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800',
    ],
  },
  {
    title: 'Modern Studio Apartment',
    description: 'Cozy studio apartment perfect for young professionals. Recently renovated with new flooring and updated kitchen. Close to public transportation and shopping centers.',
    price: 180000,
    location: 'Los Angeles, CA',
    propertyType: 'Apartment',
    status: 'Rented',
    area: 650,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    ],
  },
  {
    title: 'Spacious 3BR Apartment',
    description: 'Large 3-bedroom apartment with balcony, perfect for families. Features include master suite, walk-in closets, and updated bathrooms. Pet-friendly building with gym and pool.',
    price: 450000,
    location: 'Chicago, IL',
    propertyType: 'Apartment',
    status: 'Available',
    area: 1800,
    images: [],
  },
  // Houses
  {
    title: 'Beautiful Family Home',
    description: 'Stunning 4-bedroom, 3-bathroom family home with large backyard and 2-car garage. Recently renovated kitchen and bathrooms. Located in a quiet, family-friendly neighborhood with excellent schools nearby.',
    price: 650000,
    location: 'Austin, TX',
    propertyType: 'House',
    status: 'Available',
    area: 2500,
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    ],
  },
  {
    title: 'Victorian Style House',
    description: 'Charming Victorian-style house with original hardwood floors, high ceilings, and period details. Needs some updates but has great potential. Large lot with mature trees.',
    price: 420000,
    location: 'Boston, MA',
    propertyType: 'House',
    status: 'Sold',
    area: 2200,
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
    ],
  },
  {
    title: 'Modern Minimalist House',
    description: 'Contemporary 3-bedroom house with open floor plan, large windows, and minimalist design. Features smart home technology, solar panels, and energy-efficient appliances.',
    price: 780000,
    location: 'Seattle, WA',
    propertyType: 'House',
    status: 'Available',
    area: 2800,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    ],
  },
  // Plots
  {
    title: 'Prime Residential Plot',
    description: 'Well-located residential plot in developing area. Perfect for building your dream home. All utilities available. Clear title and ready for construction.',
    price: 150000,
    location: 'Phoenix, AZ',
    propertyType: 'Plot',
    status: 'Available',
    area: 5000,
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
    ],
  },
  {
    title: 'Commercial Plot for Sale',
    description: 'Large commercial plot in prime business district. Ideal for retail, office, or mixed-use development. High foot traffic area with excellent visibility.',
    price: 850000,
    location: 'Miami, FL',
    propertyType: 'Plot',
    status: 'Available',
    area: 10000,
    images: [],
  },
  {
    title: 'Waterfront Plot',
    description: 'Rare waterfront plot with direct access to lake. Perfect for luxury home construction. Includes dock rights and beautiful views.',
    price: 1200000,
    location: 'Lake Tahoe, CA',
    propertyType: 'Plot',
    status: 'Sold',
    area: 7500,
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
    ],
  },
  // Commercial
  {
    title: 'Office Space for Rent',
    description: 'Modern office space in business district. 2000 sq ft with reception area, conference room, and private offices. Includes parking and high-speed internet.',
    price: 3200,
    location: 'San Francisco, CA',
    propertyType: 'Commercial',
    status: 'Rented',
    area: 2000,
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    ],
  },
  {
    title: 'Retail Store Front',
    description: 'Prime retail space in busy shopping district. High visibility location with large display windows. Perfect for retail business or restaurant.',
    price: 450000,
    location: 'Las Vegas, NV',
    propertyType: 'Commercial',
    status: 'Available',
    area: 1500,
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
    ],
  },
  {
    title: 'Warehouse Facility',
    description: 'Large warehouse facility with loading docks, office space, and ample parking. Suitable for distribution, storage, or manufacturing. Zoned for industrial use.',
    price: 1200000,
    location: 'Dallas, TX',
    propertyType: 'Commercial',
    status: 'Available',
    area: 15000,
    images: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800',
    ],
  },
  // Edge cases for testing
  {
    title: 'Budget-Friendly Apartment',
    description: 'Affordable 1-bedroom apartment in good condition. Great for first-time buyers or investors.',
    price: 95000,
    location: 'Detroit, MI',
    propertyType: 'Apartment',
    status: 'Available',
    area: 550,
    images: [],
  },
  {
    title: 'Luxury Penthouse',
    description: 'Exclusive penthouse with panoramic city views, private terrace, and premium finishes throughout. Building amenities include concierge, rooftop pool, and fitness center.',
    price: 2500000,
    location: 'Manhattan, NY',
    propertyType: 'Apartment',
    status: 'Available',
    area: 3500,
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    ],
  },
  {
    title: 'Fixer Upper House',
    description: 'Needs renovation but has great bones. Original features intact. Great investment opportunity for those willing to put in the work.',
    price: 280000,
    location: 'Portland, OR',
    propertyType: 'House',
    status: 'Available',
    area: 1900,
    images: [],
  },
];

// Connect to database and seed
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    const conn = await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/real-estate',
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Clear existing properties (optional - comment out if you want to keep existing data)
    await Property.deleteMany({});
    console.log('Cleared existing properties...');

    // Insert sample properties
    const properties = await Property.insertMany(sampleProperties);
    console.log(`✅ Successfully seeded ${properties.length} properties!`);

    // Display summary
    console.log('\n📊 Seeding Summary:');
    const summary = await Property.aggregate([
      {
        $group: {
          _id: { type: '$propertyType', status: '$status' },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { '_id.type': 1, '_id.status': 1 },
      },
    ]);

    summary.forEach((item) => {
      console.log(
        `  ${item._id.type} - ${item._id.status}: ${item.count} properties`
      );
    });

    console.log('\n✨ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
