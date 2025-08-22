import Sequelize from 'sequelize';
import dotenv from 'dotenv';

// Import models
import userModel from './user.js';
import categoryModel from './category.js';
import productModel from './product.js';
import tokenBlacklistModel from './tokenBlacklist.js';

dotenv.config();

// Database connection
const sequelize = new Sequelize(
  process.env.DB_NAME || 'express_api_dev',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASS || 'postgres',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false
  }
);

// Create models
const User = userModel(sequelize, Sequelize.DataTypes);
const Category = categoryModel(sequelize, Sequelize.DataTypes);
const Product = productModel(sequelize, Sequelize.DataTypes);
const TokenBlacklist = tokenBlacklistModel(sequelize, Sequelize.DataTypes);

// Set up relationships dengan alias yang konsisten
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

// Token blacklist relationship
User.hasMany(TokenBlacklist, { foreignKey: 'userId', as: 'blacklistedTokens' });
TokenBlacklist.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Export everything
export { User, Category, Product, TokenBlacklist, sequelize };
