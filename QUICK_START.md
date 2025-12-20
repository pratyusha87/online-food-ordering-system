# 🚀 Quick Start Guide - Foodify

## Step-by-Step Setup

### Prerequisites Check
- ✅ MongoDB running (local on 127.0.0.1:27017)
- ✅ Node.js installed
- ✅ npm available

### 1. Backend Setup (2 minutes)

```bash
cd backend
npm install          # Install dependencies
node seed.js         # Populate database with 25 food items
node server.js       # Start server on http://localhost:5000
```

**Expected Output:**
```
✅ Server running on port 5000
✅ MongoDB Connected
```

### 2. Frontend Setup (1 minute)

Open `frontend/index.html` in your web browser.

**Or use VS Code Live Server:**
- Right-click on `frontend/index.html`
- Select "Open with Live Server"

## 🧪 Testing the System

### Step 1: Create Account
1. Click on the home page
2. Fill registration form with:
   - Name, Email, Password
   - Phone, Address, City, Pincode
3. Submit

### Step 2: Browse Menu
1. Click "Order Now" or "Menu"
2. Use category filters to browse
3. See food items with ratings and prices

### Step 3: Add to Cart
1. Click "Add" button on any food item
2. Quantity controls appear in cart

### Step 4: Checkout
1. Click cart icon
2. Review items and totals
3. Click "Proceed to Checkout"
4. Enter delivery details
5. Choose payment method
6. Click "Place Order"

### Step 5: Track Order
1. Click "My Orders"
2. See all your orders with status

## 📊 Database

The system uses MongoDB local instance at:
```
mongodb://127.0.0.1:27017/foodapp
```

### Sample Data Included:
- 25 delicious food items
- 6 categories (Breakfast, Lunch, Dinner, Dessert, Beverages, Snacks)
- Ratings and reviews

## 🔧 API Endpoints

### Auth APIs
```
POST   /api/auth/register     → Register new user
POST   /api/auth/login        → Login user
GET    /api/auth/me           → Get current user profile
```

### Food APIs
```
GET    /api/foods             → Get all foods
GET    /api/foods/category/:category → Filter by category
POST   /api/foods             → Add new food (Admin)
PUT    /api/foods/:id         → Update food
DELETE /api/foods/:id         → Delete food
```

### Order APIs
```
POST   /api/orders            → Create new order
GET    /api/orders            → Get all orders (Admin)
GET    /api/orders/user/my-orders → Get user's orders
GET    /api/orders/:id        → Get order details
PATCH  /api/orders/:id/status → Update order status (Admin)
PATCH  /api/orders/:id/cancel → Cancel order
```

## 📝 Features Checklist

### ✅ User Features
- [x] Registration with address details
- [x] Login with JWT authentication
- [x] Browse food by category
- [x] Food ratings and reviews
- [x] Shopping cart management
- [x] Checkout with delivery address
- [x] Multiple payment methods
- [x] Order tracking with status
- [x] Order history
- [x] User profile

### ✅ Technical Features
- [x] RESTful API backend
- [x] JWT authentication
- [x] MongoDB database
- [x] Input validation
- [x] Error handling
- [x] CORS enabled
- [x] Responsive design
- [x] Modern UI with animations
- [x] Toast notifications
- [x] Local storage for cart

## 🎨 UI Components

- Modern navigation bar with user menu
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Category filter buttons
- Food cards with images and ratings
- Shopping cart with quantity controls
- Order tracking cards with status
- User profile display
- Toast notifications for feedback

## 🐛 Troubleshooting

### Issue: "Server not responding"
**Solution:** Ensure Node server is running:
```bash
cd backend
node server.js
```

### Issue: "Cannot connect to MongoDB"
**Solution:** Ensure MongoDB is running:
```bash
# Windows - MongoDB should be running as service
# Check services or start MongoDB manually
mongod
```

### Issue: "No food items showing"
**Solution:** Seed the database:
```bash
cd backend
node seed.js
```

### Issue: "CORS error in browser console"
**Solution:** Backend needs to be running on port 5000. Check:
1. Backend is running (`npm start`)
2. Port 5000 is not blocked
3. Frontend accessing `http://localhost:5000/api`

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (iOS/Android)

## 🎯 Next Steps

1. **Customize:** Edit colors and styles in `frontend/src/css/style.css`
2. **Add More Foods:** Edit `backend/seed.js` to add your items
3. **Connect Database:** Update `backend/.env` with your MongoDB Atlas URL
4. **Deploy:** 
   - Backend to Heroku/Railway
   - Frontend to Netlify/Vercel

## 📞 Support

Check the main README.md for more detailed documentation.

---

**Everything is set up! Start ordering delicious food! 🍕🍔🍜**