import { Product, Category } from '../../models/index.js';
import { parsePagination, parseSort, buildSearchFilter } from '../utils/query.js';
import { Op } from 'sequelize';

// Get all products with pagination, search, and filters
const index = async (req, res, next) => {
  try {
    const { q, search, categoryId, minPrice, maxPrice } = req.query;
    const { page, limit, offset } = parsePagination(req.query);
    const { sortBy, order } = parseSort(req.query, ['id', 'name', 'price', 'createdAt'], 'createdAt');

    // Build search filter
    const where = {
      ...buildSearchFilter(q || search, ['name', 'description'])
    };

    // Add category filter
    if (categoryId) {
      where.categoryId = categoryId;
    }

    // Add price filters
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = Number(minPrice);
      if (maxPrice) where.price[Op.lte] = Number(maxPrice);
    }

    // Get products from database
    const { rows, count } = await Product.findAndCountAll({
      where,
      limit,
      offset,
      include: [{ 
        model: Category, 
        as: 'category', 
        attributes: ['id', 'name'] 
      }],
      order: [[sortBy, order]]
    });

    // Send response
    res.json({
      success: true,
      data: rows,
      meta: {
        page, 
        limit, 
        total: count, 
        totalPages: Math.ceil(count / limit),
        sortBy, 
        order, 
        q: q || search || null, 
        categoryId: categoryId || null
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get single product by ID
const show = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{ 
        model: Category, 
        as: 'category', 
        attributes: ['id', 'name'] 
      }]
    });
    
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }
    
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// Create new product
const create = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// Update product
const update = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }
    
    await product.update(req.body);
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// Delete product
const destroy = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }
    
    await product.destroy();
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
};

export default { index, show, create, update, destroy };
