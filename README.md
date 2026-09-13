# Trading Hub - Professional Trading Signals & Strategies Platform

A full-featured web platform for selling trading signals, technical indicators, and trading strategies.

## Features

### Frontend (React)
- Modern, responsive UI design
- Product catalog with filtering
- User authentication
- Shopping cart and checkout
- User dashboard
- Real-time notifications

### Backend (Node.js/Express)
- RESTful API
- User authentication with JWT
- Product management
- Order processing
- Payment integration (Stripe)
- Email notifications

### Database (MongoDB)
- User profiles
- Product listings
- Order history
- Subscription management
- Performance metrics

## Tech Stack

**Frontend:**
- React 18
- React Router
- Tailwind CSS
- Axios
- Chart.js

**Backend:**
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- Stripe API
- Nodemailer

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB
- npm or yarn

### Setup

1. Clone the repository
```bash
git clone https://github.com/nakayanja2018-arch/trading-hub.git
cd trading-hub
```

2. Install backend dependencies
```bash
npm install
```

3. Install frontend dependencies
```bash
cd client
npm install
cd ..
```

4. Create `.env` file with your configuration
```bash
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_key
STRIPE_PUBLIC_KEY=your_stripe_public_key
PORT=5000
```

5. Start the backend server
```bash
npm start
```

6. In a new terminal, start the frontend
```bash
cd client
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
trading-hub/
├── server.js                 # Express server
├── models/                   # MongoDB schemas
│   ├── User.js
│   ├── Product.js
│   └── Order.js
├── routes/                   # API routes
│   ├── auth.js
│   ├── products.js
│   ├── orders.js
│   └── users.js
├── client/                   # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Header.js
│       │   ├── Hero.js
│       │   ├── ProductCatalog.js
│       │   ├── Features.js
│       │   ├── Testimonials.js
│       │   └── Footer.js
│       ├── App.js
│       └── index.js
└── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user/:userId` - Get user orders
- `PUT /api/orders/:id` - Update order status

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

## Features

### Trading Signals
- Real-time buy/sell alerts
- Multi-asset support (Forex, Crypto, Stocks, Commodities)
- Subscription-based model

### Indicators
- Technical analysis indicators
- Multi-platform compatibility
- Customizable parameters

### Strategies
- Pre-built trading strategies
- Backtesting results
- Risk management tools

## Security

- JWT-based authentication
- Password hashing with bcryptjs
- CORS enabled
- Input validation
- SSL encryption ready

## Disclaimer

Trading involves substantial risk of loss. Past performance is not indicative of future results. All trading products are provided as-is without guarantees.

## License

MIT License - see LICENSE file for details

## Support

For support, email support@tradinghub.com or create an issue in the repository.
