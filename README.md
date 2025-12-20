# 🍽️ Foodify - Online Food Ordering & Delivery System

A modern, user-friendly online food ordering and delivery system built with **Node.js**, **Express**, **MongoDB**, and **Vanilla JavaScript**.

## ✨ Features

### User Features
- 🔐 **User Authentication**: Secure registration and login with JWT tokens
- 🍔 **Browse Menu**: Browse food items by category (Breakfast, Lunch, Dinner, Dessert, Beverages, Snacks)
- 🛒 **Shopping Cart**: Add/remove items, manage quantities
- 💳 **Multiple Payment Options**: Cash on Delivery, Card, UPI
- 📦 **Order Tracking**: Real-time order status updates
- ⭐ **Ratings & Reviews**: See food ratings and customer reviews
- 👤 **User Profile**: View and manage user information
- 📞 **Order History**: View all past orders

### Admin Features
- 📊 **Order Management**: View and update order status
- 🍴 **Food Management**: Add, update, delete food items
- 📈 **Analytics**: Track orders and revenue

## 🛠️ Tech Stack

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose ODM
- JWT Authentication
- Bcrypt for password hashing

**Frontend:**
- HTML5
- CSS3 (Responsive Design)
- Vanilla JavaScript
- Font Awesome Icons

## 📋 Prerequisites

Before you begin, make sure you have:
- **Node.js** (v14 or higher)
- **MongoDB** (Local or MongoDB Atlas account)
- **Git**
- **A modern web browser**

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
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
