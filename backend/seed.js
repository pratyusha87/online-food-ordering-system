const mongoose = require("mongoose");
const Food = require("./src/models/food");
require("dotenv").config();

const sampleFoods = [
  // Breakfast
  {
    name: "Masala Dosa",
    description: "Crispy dosa filled with spiced potato filling, served with sambar and chutney",
    price: 150,
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1668050473867-ffd22cf27a69?w=400",
    rating: 4.8,
    reviews: 245,
    availability: true
  },
  {
    name: "Idli Sambar",
    description: "Soft and fluffy steamed rice cakes with sambar and coconut chutney",
    price: 120,
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1585238341710-4aeb8d000c50?w=400",
    rating: 4.7,
    reviews: 189,
    availability: true
  },
  {
    name: "Pancakes with Syrup",
    description: "Fluffy American style pancakes topped with maple syrup and butter",
    price: 180,
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400",
    rating: 4.6,
    reviews: 156,
    availability: true
  },
  {
    name: "Aloo Paratha",
    description: "Whole wheat bread stuffed with spiced potatoes, served with yogurt",
    price: 130,
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
    rating: 4.7,
    reviews: 203,
    availability: true
  },
  
  // Lunch
  {
    name: "Butter Chicken",
    description: "Tender chicken in rich tomato cream sauce, served with naan",
    price: 320,
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1603894542802-f1b40306003d?w=400",
    rating: 4.9,
    reviews: 512,
    availability: true
  },
  {
    name: "Biryani Rice",
    description: "Fragrant basmati rice with meat or vegetables, cooked with spices",
    price: 280,
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1585864299869-592a1faf2350?w=400",
    rating: 4.8,
    reviews: 387,
    availability: true
  },
  {
    name: "Paneer Tikka",
    description: "Grilled cottage cheese cubes marinated in yogurt and spices",
    price: 250,
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1599599810694-b3d1edc6a5f5?w=400",
    rating: 4.7,
    reviews: 298,
    availability: true
  },
  {
    name: "Chow Mein",
    description: "Indo-Chinese style noodles with vegetables and soy sauce",
    price: 220,
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1612874742237-6526221fcf4f?w=400",
    rating: 4.6,
    reviews: 267,
    availability: true
  },
  {
    name: "Chole Bhature",
    description: "Fluffy fried bread with spiced chickpea curry and pickle",
    price: 200,
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
    rating: 4.7,
    reviews: 345,
    availability: true
  },

  // Dinner
  {
    name: "Tandoori Chicken",
    description: "Marinated and grilled chicken with rice and vegetables",
    price: 350,
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1599599810694-b3d1edc6a5f5?w=400",
    rating: 4.8,
    reviews: 421,
    availability: true
  },
  {
    name: "Fish Curry",
    description: "Fresh fish in aromatic coconut-based curry with rice",
    price: 380,
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
    rating: 4.7,
    reviews: 267,
    availability: true
  },
  {
    name: "Rogan Josh",
    description: "Tender lamb pieces in aromatic spiced gravy, served with rice",
    price: 420,
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1565557623814-dea3024ef929?w=400",
    rating: 4.8,
    reviews: 334,
    availability: true
  },
  {
    name: "Veggie Steak",
    description: "Grilled mixed vegetables with garlic butter and herbs",
    price: 300,
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
    rating: 4.6,
    reviews: 198,
    availability: true
  },

  // Desserts
  {
    name: "Gulab Jamun",
    description: "Soft milk solids in sweet syrup, served warm",
    price: 100,
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1585080201306-8aca07bbf519?w=400",
    rating: 4.8,
    reviews: 523,
    availability: true
  },
  {
    name: "Chocolate Cake",
    description: "Rich chocolate cake with chocolate frosting",
    price: 150,
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    rating: 4.7,
    reviews: 412,
    availability: true
  },
  {
    name: "Ice Cream Sundae",
    description: "Vanilla ice cream topped with chocolate sauce and toppings",
    price: 120,
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e0f0?w=400",
    rating: 4.9,
    reviews: 634,
    availability: true
  },
  {
    name: "Rasmalai",
    description: "Sweet cottage cheese dumplings in thick milk syrup",
    price: 110,
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1585518419759-98dcbef3e4d2?w=400",
    rating: 4.7,
    reviews: 289,
    availability: true
  },

  // Beverages
  {
    name: "Fresh Mango Lassi",
    description: "Creamy yogurt-based drink with fresh mango puree",
    price: 80,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1534618666858-055db1ccf5ca?w=400",
    rating: 4.8,
    reviews: 387,
    availability: true
  },
  {
    name: "Masala Chai",
    description: "Traditional Indian tea with aromatic spices",
    price: 50,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1597318788019-c1399a5d1bb0?w=400",
    rating: 4.7,
    reviews: 298,
    availability: true
  },
  {
    name: "Iced Coffee",
    description: "Chilled coffee with cream and ice",
    price: 90,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400",
    rating: 4.6,
    reviews: 256,
    availability: true
  },
  {
    name: "Fresh Lemonade",
    description: "Freshly squeezed lemon juice with mint and honey",
    price: 60,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1585864285576-66e5e6e1dd8f?w=400",
    rating: 4.7,
    reviews: 345,
    availability: true
  },

  // Snacks
  {
    name: "Samosa (3 pieces)",
    description: "Crispy fried pastry filled with spiced potatoes",
    price: 80,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
    rating: 4.7,
    reviews: 456,
    availability: true
  },
  {
    name: "Onion Pakora",
    description: "Crispy onion fritters coated in chickpea flour batter",
    price: 100,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
    rating: 4.6,
    reviews: 234,
    availability: true
  },
  {
    name: "Paneer Fries",
    description: "Crispy fried cottage cheese cubes",
    price: 120,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1599599810694-b3d1edc6a5f5?w=400",
    rating: 4.8,
    reviews: 312,
    availability: true
  },
  {
    name: "Spring Rolls",
    description: "Crispy rolls filled with vegetables and meat",
    price: 110,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1612874742237-6526221fcf4f?w=400",
    rating: 4.7,
    reviews: 267,
    availability: true
  }
];

async function seedFoods() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing foods
    await Food.deleteMany({});
    console.log("🧹 Cleared existing food items");

    // Insert sample foods
    const result = await Food.insertMany(sampleFoods);
    console.log(`✅ Added ${result.length} food items to database`);

    mongoose.disconnect();
    console.log("✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedFoods();