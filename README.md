# Product Comparison Website

A full-stack web application that allows users to compare products side by side, helping them make informed purchasing decisions.

## Features

- User Authentication (Register/Login)
- Product Browsing and Search
- Side-by-Side Product Comparison
- Detailed Product Information
- Responsive Design

## Tech Stack

### Frontend
- React with Vite
- Chakra UI for styling
- React Router for navigation
- Axios for API requests
- Context API for state management

### Backend
- Node.js with Express
- MongoDB for database
- JWT for authentication
- bcryptjs for password hashing

## Prerequisites

Before running this project, make sure you have installed:
- Node.js (v14 or higher)
- MongoDB Community Server
- npm (comes with Node.js)

## Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd product-comparison-website
\`\`\`

2. Install backend dependencies:
\`\`\`bash
cd backend
npm install
\`\`\`

3. Install frontend dependencies:
\`\`\`bash
cd ../frontend
npm install
\`\`\`

4. Create .env file in the backend directory:
\`\`\`
PORT=5000
MONGO_URI=mongodb://localhost:27017/product-comparison
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
\`\`\`

## Running the Application

1. Start MongoDB service (if not running)

2. Start the backend server:
\`\`\`bash
cd backend
npm run dev
\`\`\`

3. Start the frontend development server:
\`\`\`bash
cd frontend
npm run dev
\`\`\`

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

\`\`\`
product-comparison-website/
├── backend/
│   ├── config/         # Database configuration
│   ├── controllers/    # Request handlers
│   ├── middleware/     # Custom middleware
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   ├── utils/          # Helper functions
│   └── server.js       # Entry point
├── frontend/
│   ├── public/         # Static files
│   └── src/
│       ├── components/ # Reusable components
│       ├── context/    # Global state management
│       ├── pages/      # Page components
│       └── services/   # API services
└── README.md
\`\`\`

## API Endpoints

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user

### Products
- GET /api/products - Get all products
- GET /api/products/:id - Get single product
- POST /api/products/compare - Compare products

## Contributing

1. Fork the repository
2. Create your feature branch: \`git checkout -b feature/my-feature\`
3. Commit your changes: \`git commit -m 'Add my feature'\`
4. Push to the branch: \`git push origin feature/my-feature\`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.