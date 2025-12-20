# 📡 API TESTING & EXAMPLES

## Base URL
```
http://localhost:5000/api
```

## 🔐 Authentication Examples

### 1. Register User
```bash
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "phone": "9876543210",
  "address": "123 Main Street",
  "city": "Mumbai",
  "pincode": "400001"
}

Response (201):
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### 2. Login User
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}

Response (200):
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "address": "123 Main Street",
    "city": "Mumbai",
    "pincode": "400001"
  }
}
```

### 3. Get Current User (Protected)
```bash
GET /auth/me
Authorization: Bearer YOUR_TOKEN_HERE

Response (200):
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "address": "123 Main Street",
  "city": "Mumbai",
  "pincode": "400001",
  "createdAt": "2025-12-19T10:30:00.000Z"
}
```

## 🍔 Food API Examples

### 1. Get All Foods
```bash
GET /foods

Response (200):
{
  "success": true,
  "count": 25,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Butter Chicken",
      "description": "Tender chicken in rich tomato cream sauce, served with naan",
      "price": 320,
      "category": "Lunch",
      "image": "https://images.unsplash.com/photo-1603894542802...",
      "rating": 4.9,
      "reviews": 512,
      "availability": true,
      "createdAt": "2025-12-19T10:30:00.000Z"
    },
    ...more items
  ]
}
```

### 2. Get Foods by Category
```bash
GET /foods/category/Breakfast

Response (200):
{
  "success": true,
  "count": 4,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Masala Dosa",
      "category": "Breakfast",
      ...
    },
    ...more breakfast items
  ]
}
```

### 3. Add Food (Admin Only)
```bash
POST /foods
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "name": "Cheese Pizza",
  "description": "Delicious cheese pizza with tomato sauce",
  "price": 250,
  "category": "Lunch",
  "image": "https://images.unsplash.com/photo-pizza...",
  "rating": 4.6,
  "reviews": 150
}

Response (201):
{
  "success": true,
  "message": "Food added successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Cheese Pizza",
    ...
  }
}
```

### 4. Update Food (Admin Only)
```bash
PUT /foods/507f1f77bcf86cd799439011
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "price": 280,
  "availability": false
}

Response (200):
{
  "success": true,
  "message": "Food updated successfully",
  "data": {...updated food}
}
```

### 5. Delete Food (Admin Only)
```bash
DELETE /foods/507f1f77bcf86cd799439011
Authorization: Bearer ADMIN_TOKEN

Response (200):
{
  "success": true,
  "message": "Food deleted successfully"
}
```

## 📦 Order API Examples

### 1. Create Order (Protected)
```bash
POST /orders
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "items": [
    {
      "foodId": "507f1f77bcf86cd799439011",
      "name": "Butter Chicken",
      "price": 320,
      "quantity": 2,
      "total": 640
    },
    {
      "foodId": "507f1f77bcf86cd799439012",
      "name": "Biryani Rice",
      "price": 280,
      "quantity": 1,
      "total": 280
    }
  ],
  "totalAmount": 970,
  "deliveryAddress": "123 Main Street, Apt 4B",
  "deliveryCity": "Mumbai",
  "deliveryPincode": "400001",
  "paymentMethod": "Cash"
}

Response (201):
{
  "success": true,
  "message": "Order placed successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "userId": "507f1f77bcf86cd799439011",
    "items": [...],
    "totalAmount": 970,
    "status": "Pending",
    "deliveryTime": "30-40 mins",
    "createdAt": "2025-12-19T10:35:00.000Z"
  }
}
```

### 2. Get User's Orders (Protected)
```bash
GET /orders/user/my-orders
Authorization: Bearer YOUR_TOKEN_HERE

Response (200):
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "userId": "507f1f77bcf86cd799439011",
      "items": [...],
      "totalAmount": 970,
      "status": "Delivered",
      "deliveryAddress": "123 Main Street",
      "deliveryCity": "Mumbai",
      "deliveryPincode": "400001",
      "paymentMethod": "Cash",
      "deliveryTime": "30-40 mins",
      "createdAt": "2025-12-19T10:35:00.000Z"
    },
    ...more orders
  ]
}
```

### 3. Get Order Details (Protected)
```bash
GET /orders/507f1f77bcf86cd799439013
Authorization: Bearer YOUR_TOKEN_HERE

Response (200):
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "userId": "507f1f77bcf86cd799439011",
    "items": [
      {
        "foodId": "507f1f77bcf86cd799439011",
        "name": "Butter Chicken",
        "price": 320,
        "quantity": 2,
        "total": 640
      }
    ],
    "totalAmount": 970,
    "status": "Preparing",
    "deliveryAddress": "123 Main Street",
    "deliveryCity": "Mumbai",
    "deliveryPincode": "400001",
    "paymentMethod": "Cash",
    "deliveryTime": "30-40 mins",
    "createdAt": "2025-12-19T10:35:00.000Z"
  }
}
```

### 4. Update Order Status (Admin Only)
```bash
PATCH /orders/507f1f77bcf86cd799439013/status
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  "status": "Out for Delivery"
}

Response (200):
{
  "success": true,
  "message": "Order status updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "status": "Out for Delivery",
    "updatedAt": "2025-12-19T10:40:00.000Z",
    ...rest of order
  }
}
```

### 5. Cancel Order (Protected)
```bash
PATCH /orders/507f1f77bcf86cd799439013/cancel
Authorization: Bearer YOUR_TOKEN_HERE

Response (200):
{
  "success": true,
  "message": "Order cancelled successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "status": "Cancelled",
    "updatedAt": "2025-12-19T10:42:00.000Z",
    ...rest of order
  }
}
```

### 6. Get All Orders (Admin Only)
```bash
GET /orders
Authorization: Bearer ADMIN_TOKEN

Response (200):
{
  "success": true,
  "count": 45,
  "data": [
    {...order1},
    {...order2},
    ...all orders
  ]
}
```

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123",
    "phone": "9876543210",
    "address": "123 Main Street",
    "city": "Mumbai",
    "pincode": "400001"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

### Get Foods
```bash
curl -X GET http://localhost:5000/api/foods
```

### Get Foods by Category
```bash
curl -X GET http://localhost:5000/api/foods/category/Breakfast
```

### Create Order (with token)
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "items": [...],
    "totalAmount": 970,
    "deliveryAddress": "123 Main Street",
    "deliveryCity": "Mumbai",
    "deliveryPincode": "400001",
    "paymentMethod": "Cash"
  }'
```

## 🧪 Testing with Postman

1. Create new request
2. Set Method (GET/POST/PUT/PATCH/DELETE)
3. Enter URL: `http://localhost:5000/api/endpoint`
4. For protected routes, add header:
   ```
   Authorization: Bearer YOUR_TOKEN_HERE
   ```
5. For POST/PUT/PATCH, set Body to JSON
6. Send request

## ✅ Order Status Workflow

```
User Orders → Pending
              ↓
Admin Confirms → Confirmed
              ↓
Kitchen Prepares → Preparing
              ↓
Out for Delivery → Out for Delivery
              ↓
Customer Receives → Delivered

OR

At any point → Cancelled
```

## 🔑 Sample Token

After login, you'll receive a JWT token that looks like:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImlhdCI6MTcwMjk2NDUwMH0.kSz3XXXXXXX
```

Use this in the Authorization header for protected endpoints.

## 📋 Valid Categories

- Breakfast
- Lunch
- Dinner
- Dessert
- Beverages
- Snacks

## 💳 Valid Payment Methods

- Cash
- Card
- UPI

## 📊 Order Status Values

- Pending
- Confirmed
- Preparing
- Out for Delivery
- Delivered
- Cancelled

---

**Happy API Testing! 🚀**