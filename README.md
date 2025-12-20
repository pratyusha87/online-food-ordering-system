# 🍽️ Foodify - Online Food Ordering & Delivery System

A modern, full-stack food ordering platform built with Node.js, Express, MongoDB, and Tailwind CSS. Order your favorite food with real-time tracking and fast delivery!

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-v16%2B-brightgreen)

---

## ✨ Features

### 🎯 Core Features
- **User Authentication** - Secure login and registration with JWT
- **Food Catalog** - Browse food items by categories (Breakfast, Lunch, Dinner, Dessert, Beverages, Snacks)
- **Shopping Cart** - Add/remove items, manage quantities
- **Checkout** - Multiple payment methods (Cash, Card, UPI)
- **Order Management** - Track orders in real-time with 6 status stages
- **User Profile** - View profile details and delivery address
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

### 🎨 Modern UI/UX
- **Tailwind CSS** - Clean, modern styling with utility-first approach
- **Smooth Animations** - Transitions, hover effects, and loading states
- **Glassmorphism** - Modern frosted glass design elements
- **Responsive Layout** - Mobile-first approach with breakpoints
- **Toast Notifications** - Real-time user feedback

### 🔐 Security
- **Password Hashing** - bcryptjs with 10 salt rounds
- **JWT Authentication** - Secure token-based authentication
- **Protected Routes** - Middleware-based authorization
- **Input Validation** - Server-side form validation

### 📊 Advanced Features
- **Order Tracking** - Real-time delivery status updates
- **Search & Filter** - Filter foods by category
- **Cart Persistence** - LocalStorage integration for cart recovery
- **User Addresses** - Multiple delivery address fields
- **Order History** - Complete order tracking with details

---

## 🛠️ Technology Stack

### Backend
```
Node.js + Express.js
MongoDB with Mongoose ODM
JWT Authentication
bcryptjs Password Hashing
CORS Enabled
```

### Frontend
```
HTML5 Semantic Markup
CSS3 with Tailwind CSS
Vanilla JavaScript (ES6+)
Font Awesome Icons
LocalStorage API
Fetch API
```

### Database
```
MongoDB (Local/Atlas)
Collections: Users, Foods, Orders
```

---

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)
- **Python** (for frontend server) - [Download](https://www.python.org/)

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/online-food-ordering-system.git
cd online-food-ordering-system
```

### 2️⃣ Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (if needed)
echo DATABASE_URL=mongodb://127.0.0.1:27017/foodapp > .env
echo JWT_SECRET=your_jwt_secret_key >> .env
echo PORT=5000 >> .env

# Start MongoDB (if local)
# On Windows: mongod

# Start backend server
node server.js
# OR with npm
npm start
```

**Backend running on:** `http://localhost:5000`

### 3️⃣ Frontend Setup

```bash
cd ../frontend

# Start frontend server (Python built-in server)
python -m http.server 3000
```

**Frontend running on:** `http://localhost:3000`

---

## 📁 Project Structure

```
online-food-ordering-system/
├── backend/
│   ├── src/
│   │   ├── app.js              # Express app configuration
│   │   ├── config/
│   │   │   └── db.js           # MongoDB connection
│   │   ├── controllers/        # Business logic
│   │   │   ├── authCtrl.js     # Auth logic
│   │   │   ├── authFoodCtrl.js # Food CRUD operations
│   │   │   └── orderctrl.js    # Order management
│   │   ├── middleware/
│   │   │   └── auth.js         # JWT verification middleware
│   │   ├── models/             # Database schemas
│   │   │   ├── user.js         # User schema
│   │   │   ├── food.js         # Food schema
│   │   │   └── order.js        # Order schema
│   │   └── routes/             # API routes
│   │       ├── authRoutes.js   # Auth endpoints
│   │       ├── foodRoutes.js   # Food endpoints
│   │       └── orderRoutes.js  # Order endpoints
│   ├── server.js               # Server entry point
│   ├── package.json            # Dependencies
│   └── .env                    # Environment variables
│
├── frontend/
│   ├── index.html              # Main HTML file
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── css/
│   │   │   └── style.css       # Tailwind custom styles
│   │   ├── js/
│   │   │   └── script.js       # Frontend logic
│   │   └── pages/              # Page components
│   └── package.json            # Dependencies (if using build tools)
│
└── README.md                   # This file
```

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login user
GET    /api/auth/user          - Get current user (Protected)
```

### Food Management
```
GET    /api/foods              - Get all foods
GET    /api/foods/:category    - Get foods by category
POST   /api/foods              - Add new food (Admin)
PUT    /api/foods/:id          - Update food (Admin)
DELETE /api/foods/:id          - Delete food (Admin)
```

### Orders
```
POST   /api/orders             - Create new order (Protected)
GET    /api/orders             - Get user's orders (Protected)
GET    /api/orders/:id         - Get order details (Protected)
PUT    /api/orders/:id         - Update order status (Protected)
DELETE /api/orders/:id         - Cancel order (Protected)
```

---

## 🔐 Authentication

The system uses **JWT (JSON Web Tokens)** for authentication:

1. User registers/logs in
2. Server returns JWT token
3. Token stored in browser's localStorage
4. Token sent in Authorization header for protected routes
5. Middleware verifies token before accessing protected endpoints

**Token Format:** `Authorization: Bearer <token>`

---

## 💾 Database Schema

### User Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: String,
  city: String,
  pincode: String,
  createdAt: Date
}
```

### Food Collection
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String (enum),
  rating: Number (4.5-5.0),
  reviews: Number,
  image: String (URL),
  availability: Boolean,
  createdAt: Date
}
```

### Order Collection
```javascript
{
  userId: ObjectId,
  items: Array,
  totalAmount: Number,
  deliveryAddress: String,
  city: String,
  pincode: String,
  paymentMethod: String,
  status: String (Pending, Confirmed, Preparing, Out for Delivery, Delivered, Cancelled),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 How to Use

### 1. Register an Account
- Click "Register" on the auth modal
- Fill in your details (name, email, password, phone, address, city, pincode)
- Account created!

### 2. Browse Foods
- View all foods on the menu page
- Filter by category (Breakfast, Lunch, Dinner, etc.)
- Click "Add" to add items to cart

### 3. Manage Cart
- View cart items and quantities
- Increase/decrease quantity
- Remove items
- See real-time total

### 4. Checkout
- Enter/confirm delivery address
- Select payment method (Cash, Card, UPI)
- Review order summary
- Place order!

### 5. Track Orders
- Go to "My Orders" page
- See order status with real-time updates
- View order details and items
- Cancel orders if needed

---

## 🎨 Customization

### Change Colors
Edit in `frontend/src/css/style.css` or `frontend/index.html`:
- Primary Color: `#f97316` (Orange)
- Secondary Color: `#dc2626` (Red)
- Accent Color: `#fef3c7` (Light Yellow)

### Update Food Categories
Edit in `backend/src/models/food.js`:
```javascript
category: {
  type: String,
  enum: ["Breakfast", "Lunch", "Dinner", "Dessert", "Beverages", "Snacks"],
  required: true
}
```

### Customize Order Status
Edit in `backend/src/models/order.js`:
```javascript
status: {
  type: String,
  enum: ["Pending", "Confirmed", "Preparing", "Out for Delivery", "Delivered", "Cancelled"],
  default: "Pending"
}
```

---

## 📦 Sample Data

The system comes with 25 pre-seeded food items across 6 categories:
- **Breakfast** - Pancakes, Omelette, Toast with Jam
- **Lunch** - Biryani, Butter Chicken, Paneer Tikka
- **Dinner** - Grilled Salmon, Vegetable Stir Fry, Pasta Carbonara
- **Dessert** - Chocolate Cake, Ice Cream, Cheesecake
- **Beverages** - Coffee, Tea, Fresh Orange Juice
- **Snacks** - Samosas, Chips, Cookies

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod

# Check connection string in .env
DATABASE_URL=mongodb://127.0.0.1:27017/foodapp
```

### CORS Error
- Ensure backend CORS is configured correctly
- Frontend and backend must be on allowed origins
- Check `backend/src/app.js` CORS middleware

### Token Expiry
- Clear localStorage and re-login
- Tokens expire after 7 days by default

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change port in server.js
```

---

## 📝 Git Commands for This Project

### Initial Setup
```bash
git init
git add .
git commit -m "Initial commit: Online food ordering system"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/online-food-ordering-system.git
git push -u origin main
```

### Daily Development
```bash
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "Fix: Add to Cart button visibility"

# Push
git push

# Pull latest
git pull
```

### Branch Workflow
```bash
# Create feature branch
git checkout -b feature/payment-integration

# Work on feature...

# Push branch
git push -u origin feature/payment-integration

# Merge to main (after PR approval)
git checkout main
git merge feature/payment-integration
```

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** changes (`git commit -m 'Add AmazingFeature'`)
4. **Push** to branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

---

## 👨‍💻 Author

**Praty**
- GitHub: [Your GitHub](https://github.com/YOUR_USERNAME)
- Email: praty@example.com

---

## 🎯 Future Enhancements

- [ ] Admin dashboard for food management
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Real-time delivery tracking with map
- [ ] Rating and reviews system
- [ ] Promotional codes and discounts
- [ ] Push notifications for order updates
- [ ] Mobile app (React Native/Flutter)
- [ ] Advanced search and recommendations

---

## 📞 Support

For issues or questions:
1. Check [FAQs](#faq)
2. Search existing GitHub issues
3. Create a new issue with detailed information

---

## ⭐ Show Your Support

If you liked this project, please give it a ⭐ on GitHub!

---

**Happy Ordering! 🍕🍔🍜**
cd online-food-ordering-system
```

### 2. Backend Setup

#### Navigate to backend directory
```bash
cd backend
```

#### Install dependencies
```bash
npm install
```

#### Create .env file
Create a `.env` file in the `backend` directory with the following variables:
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/foodorder?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**Note:** Replace `username`, `password`, and `cluster` with your MongoDB Atlas credentials.

#### Start the backend server
```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

The server will run on `http://localhost:5000`

### 3. Frontend Setup

#### Open frontend in browser
Simply open `frontend/index.html` in your web browser.

**Or** use Live Server extension in VS Code for better experience.

## 🌱 Seed Sample Data

To populate the database with sample food items:

```bash
# From backend directory
npm run seed
```

This will add 20+ delicious food items across all categories.

## 📱 How to Use

### For Customers

1. **Register/Login**
   - Create a new account with your details
   - Or login with existing credentials

2. **Browse Menu**
   - Click "Menu" or "Order Now"
   - Filter by category to find what you want
   - View food details, ratings, and reviews

3. **Add to Cart**
   - Click "Add" button on food items
   - Manage quantities in cart

4. **Checkout**
   - Review your cart
   - Enter/confirm delivery address
   - Choose payment method
   - Place order

5. **Track Order**
   - Click "My Orders" to see order status
   - Track real-time updates

6. **View Profile**
   - Click user icon → Profile
   - View saved delivery addresses

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Food
- `GET /api/foods` - Get all foods
- `GET /api/foods/category/:category` - Get foods by category
- `POST /api/foods` - Add new food (Admin)
- `PUT /api/foods/:id` - Update food (Admin)
- `DELETE /api/foods/:id` - Delete food (Admin)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders/user/my-orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order details (Protected)
- `PATCH /api/orders/:id/status` - Update order status (Admin)
- `PATCH /api/orders/:id/cancel` - Cancel order (Protected)
- `GET /api/orders` - Get all orders (Admin)

## 📦 Project Structure

```
online-food-ordering-system/
├── backend/
│   ├── src/
│   │   ├── app.js              # Express app configuration
│   │   ├── config/
│   │   │   └── db.js           # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authCtrl.js     # Auth logic
│   │   │   ├── authFoodCtrl.js # Food logic
│   │   │   └── orderctrl.js    # Order logic
│   │   ├── middleware/
│   │   │   └── auth.js         # JWT verification
│   │   ├── models/
│   │   │   ├── user.js
│   │   │   ├── food.js
│   │   │   └── order.js
│   │   └── routes/
│   │       ├── authRoutes.js
│   │       ├── foodRoutes.js
│   │       └── orderRoutes.js
│   ├── server.js               # Server entry point
│   ├── seed.js                 # Database seeding
│   ├── package.json
│   └── .env                    # Environment variables
│
├── frontend/
│   ├── index.html              # Main HTML file
│   ├── src/
│   │   ├── css/
│   │   │   └── style.css       # Styling
│   │   ├── js/
│   │   │   └── script.js       # Frontend logic
│   │   └── pages/              # Page components
│   └── public/                 # Static assets
│
└── README.md
```

## 🎨 UI Features

- 🌈 **Modern Design**: Gradient backgrounds, smooth animations
- 📱 **Fully Responsive**: Works on desktop, tablet, and mobile
- ⚡ **Fast & Smooth**: Quick navigation, instant updates
- 🎯 **Intuitive**: Easy-to-use interface for all users
- 🔔 **Toast Notifications**: Real-time feedback for user actions

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes and endpoints
- Input validation on backend
- CORS enabled for frontend communication

## 🐛 Troubleshooting

### "Cannot GET /"
Make sure the backend server is running on port 5000

### MongoDB Connection Error
- Check your MongoDB URI in `.env`
- Verify MongoDB Atlas IP whitelist includes your machine
- Ensure MongoDB service is running (if local)

### CORS Error
The backend has CORS enabled, but make sure:
- Frontend is accessing `http://localhost:5000/api`
- Backend is running on the correct port

### No Food Items Showing
Run the seed script:
```bash
npm run seed
```

## 🚀 Deployment

### Backend Deployment (Heroku Example)
```bash
git push heroku main
```

### Frontend Deployment (Netlify/Vercel)
Simply upload the `frontend` folder

## 📝 Future Enhancements

- Real-time order notifications
- Delivery partner tracking
- Payment gateway integration (Stripe, Razorpay)
- Advanced analytics dashboard
- Recipe sharing and reviews
- Loyalty rewards program
- Mobile app (React Native)
- Live chat support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Created by **Pratyusha Sagar**

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Happy Ordering! 🍔🍕🍜**

Made with ❤️ for food lovers
