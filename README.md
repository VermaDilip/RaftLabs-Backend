# 🍔 Food Delivery Order Management System

A robust Node.js/Express backend service for managing food delivery orders with real-time status updates using Server-Sent Events (SSE).

## 📋 Table of Contents

- [Features](#-features)
- [Architecture & Design Patterns](#-architecture--design-patterns)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Order Status Flow](#-order-status-flow)
- [Real-time Updates (SSE)](#-real-time-updates-sse)
- [Validation](#-validation)
- [Error Handling](#-error-handling)
- [Testing](#-testing)
- [Scripts](#-scripts)

---

## ✨ Features

### Core Features
- 📦 **Order Management** - Create, read, update, and cancel orders
- 🍽️ **Menu Management** - CRUD operations for menu items
- 💳 **Payment Status** - Track payment states (pending, paid, failed)
- 🔄 **Auto Status Updates** - Automatic order status progression
- ⚡ **Real-time Updates** - Server-Sent Events (SSE) for live order tracking
- 🔒 **Rate Limiting** - Protection against API abuse
- ✅ **Input Validation** - Robust request validation using express-validator

### Advanced Features
- Auto-calculation of order totals
- Menu item availability checks
- Graceful shutdown handling
- MongoDB connection with retry logic
- Comprehensive error handling

---

## 🏗️ Architecture & Design Patterns

### MVC Pattern
```
┌─────────────────────────────────────────────────────────────┐
│                        CONTROLLERS                           │
│              (Request Handling & Response)                   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                         SERVICES                            │
│              (Business Logic & Validation)                   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                         MODELS                               │
│              (Data Schema & Database Ops)                    │
└─────────────────────────────────────────────────────────────┘
```

### Layer Architecture
```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│    Routes    │───▶│ Controllers  │───▶│  Services    │
└──────────────┘    └──────────────┘    └──────────────┘
      │                                       │
      │                                       ▼
      │                                ┌──────────────┐
      │                                │   Models     │
      ▼                                └──────────────┘
┌──────────────┐                              │
│   Middleware │◀─────────────────────────────┘
└──────────────┘
```

### Design Patterns Used

1. **Service Layer Pattern** - Separates business logic from controllers
2. **Repository Pattern** - Abstract database operations
3. **Middleware Pattern** - Cross-cutting concerns (auth, validation, logging)
4. **Singleton Pattern** - Service instances (orderService)
5. **Observer Pattern** - SSE for real-time updates
6. **Factory Pattern** - Order creation with validation

---

## 📁 Project Structure

```
backend/
├── .env                          # Environment variables
├── package.json                  # Project dependencies
├── package-lock.json             # Locked dependencies
├── README.md                     # Documentation
└── src/
    ├── app.js                    # Express app setup
    ├── server.js                 # Server entry point
    ├── config/
    │   ├── db.js                 # MongoDB connection
    │   └── env.js                # Environment configuration
    ├── constants/
    │   ├── messages.js           # Response messages
    │   └── statusCodes.js        # HTTP status codes
    ├── controllers/
    │   ├── menu.controller.js    # Menu request handlers
    │   └── order.controller.js   # Order request handlers
    ├── middleware/
    │   ├── error.middleware.js   # Global error handler
    │   ├── rateLimit.middleware.js # API rate limiting
    │   └── validate.middleware.js  # Request validation
    ├── models/
    │   ├── menu.model.js         # Menu item schema
    │   └── order.model.js        # Order schema
    ├── routes/
    │   ├── index.js              # Route aggregator
    │   ├── menu.routes.js        # Menu routes
    │   └── order.routes.js       # Order routes
    ├── services/
    │   ├── order.service.js      # Order business logic
    │   └── orderAutoUpdate.service.js # Auto status updates
    └── utils/
        ├── orderStatusFlow.js    # Order status progression
        └── sseClients.js         # SSE client management
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Runtime | Node.js (v16+) |
| Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Validation | Joi + express-validator |
| Security | Helmet, CORS, express-rate-limit |
| Logging | Morgan |
| Testing | Jest, Supertest |
| Dev Tools | Nodemon |
| Other | node-cron, compression |

---

## 🚀 Getting Started

### Prerequisites

- Node.js v16 or higher
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd food-delivery-order-management/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example env file
   cp .env.example .env
   
   # Edit .env with your settings (see Environment Variables below)
   ```

4. **Start MongoDB**
   ```bash
   # Local MongoDB
   mongod
   
   # OR use MongoDB Atlas connection string in .env
   ```

5. **Run the application**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Verify the server**
   ```bash
   curl http://localhost:3000/health
   ```

---

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
# Environment
NODE_ENV=development

# Server
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=27017
DB_NAME=food_delivery_db
DB_USER=
DB_PASS=

# JWT (for future use)
JWT_SECRET=your_jwt_secret_key

# Logging
LOG_LEVEL=info

# Rate Limiting
RATE_LIMIT_WINDOW_MINUTES=15
RATE_LIMIT_MAX_REQUESTS=100
```

### Variable Descriptions

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3000` |
| `DB_HOST` | MongoDB host | `localhost` |
| `DB_PORT` | MongoDB port | `27017` |
| `DB_NAME` | Database name | `food_delivery_db` |
| `DB_USER` | Database username | (empty) |
| `DB_PASS` | Database password | (empty) |
| `JWT_SECRET` | JWT signing secret | `your_jwt_secret_key` |
| `LOG_LEVEL` | Logging level | `info` |
| `RATE_LIMIT_WINDOW_MINUTES` | Rate limit window | `15` |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | `100` |

---

## 📡 API Endpoints

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |

### Menu Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/menus` | Get all available menu items | - |
| GET | `/api/menus/:id` | Get menu item by ID | - |
| POST | `/api/menus` | Create new menu item | [Menu Object](#menu-object) |
| PUT | `/api/menus/:id` | Update menu item | [Menu Object](#menu-object) |
| DELETE | `/api/menus/:id` | Delete menu item | - |

### Order Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/orders` | Get all orders | - |
| GET | `/api/orders/:id` | Get order by ID | - |
| POST | `/api/orders` | Create new order | [Order Object](#order-object) |
| PUT | `/api/orders/:id/status` | Update order status | `{ "status": "string" }` |
| PUT | `/api/orders/:id/payment` | Update payment status | `{ "paymentStatus": "string" }` |
| PUT | `/api/orders/:id/cancel` | Cancel order | - |
| GET | `/api/orders/:orderId/stream` | SSE stream for order updates | - |

---

## 📝 Request/Response Examples

### Menu Object

```json
{
  "name": "Margherita Pizza",
  "description": "Classic Italian pizza with fresh mozzarella and basil",
  "price": 12.99,
  "category": "Pizza",
  "imageUrl": "https://example.com/pizza.jpg",
  "isAvailable": true
}
```

### Order Object

```json
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "+1-555-123-4567",
  "deliveryAddress": "123 Main Street, City, State 12345",
  "items": [
    {
      "menuItem": "507f1f77bcf86cd799439011",
      "quantity": 2
    }
  ]
}
```

### Order Response

```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "+1-555-123-4567",
    "deliveryAddress": "123 Main Street, City, State 12345",
    "items": [
      {
        "menuItem": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "Margherita Pizza",
          "price": 12.99
        },
        "quantity": 2,
        "price": 12.99
      }
    ],
    "totalAmount": 25.98,
    "status": "Order Received",
    "paymentStatus": "paid",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

## 🔄 Order Status Flow

```
Order Status Progression:
═══════════════════════════════════════════════════════════════

┌─────────────────┐    ┌─────────────┐    ┌────────────────────┐    ┌─────────────────┐    ┌───────────┐
│  Order Received │───▶│  Preparing  │───▶│ Out for Delivery   │───▶│    Delivered    │───▶│  COMPLETE │
└─────────────────┘    └─────────────┘    └────────────────────┘    └─────────────────┘    └───────────┘
        │                                                                                        │
        │                                                                                        │
        │                                                                                        ▼
        │                                                                                  ┌───────────┐
        └────────────────────────────────────────────────────────────────────────────────▶│ Cancelled │
                                                                                            └───────────┘

Status Details:
═══════════════════════════════════════════════════════════════
1. Order Received    → Initial state when order is placed
2. Preparing         → Kitchen is preparing the order
3. Out for Delivery  → Order is being delivered
4. Delivered         → Order completed successfully
5. Cancelled         → Order cancelled (terminal state)
```

### Auto-Status Updates

The system automatically progresses orders through statuses every 20 seconds:

```javascript
// Status transitions occur automatically
Order Received → Preparing (20s) → Out for Delivery (20s) → Delivered
```

---

## ⚡ Real-time Updates (SSE)

### Connecting to Order Stream

```javascript
// Client-side JavaScript
const eventSource = new EventSource('http://localhost:3000/api/orders/ORDER_ID/stream');

eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Order update:', data);
  // { orderId: "...", status: "Preparing", updatedAt: "..." }
};

eventSource.onerror = () => {
  console.error('SSE connection error');
  eventSource.close();
};
```

### SSE Events

```json
// Connection established
{
  "message": "Connected to order status stream"
}

// Status update
{
  "orderId": "507f1f77bcf86cd799439011",
  "status": "Preparing",
  "updatedAt": "2024-01-15T10:30:20.000Z"
}
```

### SSE Architecture

```
┌─────────────┐     SSE Connection      ┌─────────────┐
│   Client    │◀───────────────────────▶│   Server    │
└─────────────┘                         └─────────────┘
                                              │
                                              ▼
                                    ┌─────────────────┐
                                    │   SSE Clients   │
                                    │   Utility      │
                                    └─────────────────┘
                                              │
                                              ▼
                                    ┌─────────────────┐
                                    │  Auto Update    │
                                    │  Service        │
                                    └─────────────────┘
                                              │
                                              ▼
                                    ┌─────────────────┐
                                    │     Order       │
                                    │     Model       │
                                    └─────────────────┘
```

---

## ✅ Validation

### Order Validation Rules

| Field | Validation |
|-------|------------|
| `customerName` | 2-100 characters |
| `customerEmail` | Valid email format |
| `customerPhone` | Valid phone format |
| `deliveryAddress` | Minimum 10 characters |
| `items` | Array with at least 1 item |
| `items.*.menuItem` | Valid MongoDB ObjectId |
| `items.*.quantity` | Minimum 1 |
| `items.*.price` | Positive number |

### Menu Validation Rules

| Field | Validation |
|-------|------------|
| `name` | 2-100 characters |
| `description` | 10-500 characters |
| `price` | Positive number |
| `category` | 2-50 characters |
| `imageUrl` | Valid URL (optional) |

---

## 🚨 Error Handling

### Error Types Handled

| Error Type | HTTP Status | Message |
|------------|-------------|---------|
| Validation Error | 400 | Detailed validation errors |
| Not Found | 404 | Resource not found |
| CastError | 404 | Invalid ID format |
| Duplicate Key | 400 | Duplicate field value |
| Server Error | 500 | Internal server error |

### Error Response Format

```json
{
  "success": false,
  "message": "Error message here",
  "errors": ["Detailed error 1", "Detailed error 2"]
}
```

### Error Middleware Features

- Centralized error handling
- Mongoose error normalization
- Development stack traces
- Secure error messages in production

---

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Test Configuration

```javascript
// jest.config.js (if needed)
module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/*.test.js'],
  collectCoverage: true
}
```

---

## 📜 Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `start` | `npm start` | Start production server |
| `dev` | `npm run dev` | Start with nodemon (auto-restart) |
| `test` | `npm test` | Run test suite |
| `test:watch` | `npm run test:watch` | Run tests in watch mode |

---

## 🔒 Security Features

1. **Helmet** - HTTP header security
2. **CORS** - Cross-origin resource sharing control
3. **Rate Limiting** - API abuse prevention
4. **Input Validation** - Prevent injection attacks
5. **Compression** - Response compression
6. **Secure Headers** - X-Frame-Options, X-Content-Type-Options

---

## 📊 Monitoring & Logging

- **Morgan** - HTTP request logging
- **Console logs** - Application events
- **Error logs** - Stack traces in development

---

## 🚀 Deployment

### Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use strong `JWT_SECRET`
- [ ] Configure proper rate limits
- [ ] Set up MongoDB replica set (recommended)
- [ ] Enable SSL/TLS
- [ ] Use process manager (PM2)
- [ ] Set up logging/monitoring
- [ ] Configure CORS for production domain

### Example Deployment with PM2

```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start src/server.js --name food-delivery-api

# Setup auto-restart
pm2 startup
pm2 save
```

---

## 📚 API Documentation

### Quick Start Example

```bash
# 1. Create a menu item
curl -X POST http://localhost:3000/api/menus \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Margherita Pizza",
    "description": "Classic Italian pizza with fresh mozzarella and basil",
    "price": 12.99,
    "category": "Pizza"
  }'

# 2. Get menu items
curl http://localhost:3000/api/menus

# 3. Place an order
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "+1-555-123-4567",
    "deliveryAddress": "123 Main Street, City, State 12345",
    "items": [
      {
        "menuItem": "MENU_ITEM_ID",
        "quantity": 2
      }
    ]
  }'

# 4. Track order status
curl http://localhost:3000/api/orders/ORDER_ID

# 5. Update order status (admin)
curl -X PUT http://localhost:3000/api/orders/ORDER_ID/status \
  -H "Content-Type: application/json" \
  -d '{ "status": "Preparing" }'
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 Author

Your Name - [@yourusername](https://github.com/yourusername)

---

## 🙏 Acknowledgments

- [Express.js](https://expressjs.com/)
- [Mongoose](https://mongoosejs.com/)
- [Node.js](https://nodejs.org/)
