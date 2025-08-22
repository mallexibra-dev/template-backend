# Express Sequelize PostgreSQL API

RESTful API dengan Express.js, Sequelize ORM, PostgreSQL, dan validasi Zod. Aplikasi ini menggunakan ES Modules (import/export) dan dilengkapi dengan sistem authentication JWT yang lengkap.

## ✨ Features

- 🚀 **ES Modules** - Menggunakan `import/export` modern JavaScript
- 🛡️ **JWT Authentication** - Sistem login/register dengan JWT tokens
- 🔐 **Role-Based Access Control** - Admin dan User permissions
- 🛡️ **Zod Validation** - Validasi request body yang ketat
- 🗄️ **PostgreSQL** - Database dengan Sequelize ORM
- 📄 **Pagination** - Built-in pagination untuk list endpoints
- 🔍 **Search & Filter** - Pencarian dan filter data
- 📝 **Migration & Seeder** - Database schema management
- 🎯 **Clean Code** - Struktur kode yang sederhana dan mudah dipahami

## 📦 Installation

```bash
# Clone repository
git clone <repository-url>
cd express-sequelize-pg-api

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env file dengan konfigurasi database Anda

# Run database migrations
npm run db:migrate

# Run database seeders
npm run db:seed
```

## 🚀 Usage

```bash
# Development mode
npm run dev

# Production mode
npm start
```

Server akan berjalan di `http://localhost:4000`

## 🔐 Authentication

### Register User
```bash
curl -X POST http://localhost:4000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'
```

### Login User
```bash
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Using JWT Token
```bash
# Set token variable
TOKEN="your-jwt-token-here"

# Use token in requests
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:4000/api/v1/auth/profile
```

## 📚 API Endpoints

### Authentication
```
POST   /api/v1/auth/register    # Register new user
POST   /api/v1/auth/login       # Login user
GET    /api/v1/auth/profile     # Get user profile (protected)
```

### Health Check
```
GET /health
```

### Users (Admin Only)
```
GET    /api/v1/users           # List users (admin only)
GET    /api/v1/users/:id       # Get user by ID (admin only)
POST   /api/v1/users           # Create new user (admin only)
PUT    /api/v1/users/:id       # Update user (admin only)
DELETE /api/v1/users/:id       # Delete user (admin only)
```

### Categories (Read Public, Write Protected)
```
GET    /api/v1/categories      # List categories (public)
GET    /api/v1/categories/:id  # Get category by ID (public)
POST   /api/v1/categories      # Create new category (authenticated)
PUT    /api/v1/categories/:id  # Update category (authenticated)
DELETE /api/v1/categories/:id  # Delete category (authenticated)
```

### Products (Read Public, Write Protected)
```
GET    /api/v1/products        # List products (public)
GET    /api/v1/products/:id    # Get product by ID (public)
POST   /api/v1/products        # Create new product (authenticated)
PUT    /api/v1/products/:id    # Update product (authenticated)
DELETE /api/v1/products/:id    # Delete product (authenticated)
```

## �� Query Parameters

### Pagination
```
?page=1&limit=10
```

### Search
```
?q=search_term
?search=search_term
```

### Sorting
```
?sort=name&order=asc
?sort=createdAt&order=desc
```

### Product Filters
```
?categoryId=uuid
?minPrice=1000
?maxPrice=50000
```

## 🛡️ Authentication & Authorization

### User Roles
- **`user`** - Regular user, can read public data and create/update own content
- **`admin`** - Administrator, can access all endpoints and manage users

### Protected Routes
- **Public Routes**: Categories (GET), Products (GET)
- **Authenticated Routes**: Categories (POST/PUT/DELETE), Products (POST/PUT/DELETE)
- **Admin Only Routes**: Users (all operations)

### JWT Token Structure
```javascript
{
  "userId": "user-uuid",
  "email": "user@example.com",
  "role": "user|admin",
  "iat": 1234567890,
  "exp": 1234567890
}
```

## 📝 Request Examples

### Register Admin User
```bash
curl -X POST http://localhost:4000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "password123",
    "role": "admin"
  }'
```

### Login and Get Token
```bash
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

### Create Product (Authenticated)
```bash
curl -X POST http://localhost:4000/api/v1/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Laptop Gaming",
    "description": "High performance laptop",
    "price": 15000000,
    "categoryId": "category-uuid-here"
  }'
```

### Get Users List (Admin Only)
```bash
curl -H "Authorization: Bearer ADMIN_TOKEN" \
  http://localhost:4000/api/v1/users
```

## 🛡️ Validation

Aplikasi menggunakan **Zod** untuk validasi request body:

### User Validation
- `name`: String, minimal 2 karakter, maksimal 100 karakter
- `email`: Email format yang valid, maksimal 255 karakter
- `password`: String, minimal 6 karakter, maksimal 100 karakter
- `role`: Enum ('user', 'admin'), default 'user'

### Category Validation  
- `name`: String, minimal 2 karakter, maksimal 100 karakter

### Product Validation
- `name`: String, minimal 2 karakter, maksimal 255 karakter
- `description`: String opsional, maksimal 1000 karakter
- `price`: Integer, minimal 0
- `categoryId`: UUID format yang valid

### Auth Validation
- `email`: Email format yang valid
- `password`: String, minimal 1 karakter

### Error Response Format
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## 🏗️ Project Structure

```
├── config/
│   └── config.js              # Database configuration
├── migrations/                # Sequelize migrations
├── models/                    # Sequelize models
├── seeders/                   # Database seeders
├── src/
│   ├── controllers/           # Route controllers
│   │   └── auth.controller.js # Authentication controller
│   ├── middlewares/           # Express middlewares
│   │   ├── auth.js           # JWT authentication middleware
│   │   └── validate.js       # Zod validation middleware
│   ├── routes/                # API routes
│   │   └── auth.routes.js    # Authentication routes
│   ├── utils/                 # Utility functions
│   ├── validations/           # Zod validation schemas
│   │   └── auth.validation.js # Auth validation schemas
│   ├── app.js                 # Express app configuration
│   └── server.js              # Server entry point
├── package.json
└── README.md
```

## 🌐 Environment Variables

```env
NODE_ENV=development
PORT=4000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=express_api_dev
DB_USER=postgres
DB_PASS=postgres
DB_SSL=false

# JWT
JWT_SECRET=your-super-secret-jwt-key
```

## 📊 Database Commands

```bash
# Run migrations
npm run db:migrate

# Undo last migration
npm run db:migrate:undo

# Run all seeders
npm run db:seed

# Undo all seeders
npm run db:seed:undo
```

## 🔧 Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Sequelize** - ORM for PostgreSQL
- **PostgreSQL** - Database
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Zod** - Schema validation
- **Morgan** - HTTP request logger
- **Dotenv** - Environment variables
- **UUID** - Unique identifiers

## 📄 License

MIT
