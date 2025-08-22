import { User } from '../../models/index.js';
import { parsePagination, parseSort, buildSearchFilter } from '../utils/query.js';

// Get all users with pagination and search
const index = async (req, res, next) => {
  try {
    const { q, search } = req.query;
    const { page, limit, offset } = parsePagination(req.query);
    const { sortBy, order } = parseSort(req.query, ['id', 'name', 'email', 'createdAt'], 'createdAt');

    // Build search filter
    const where = buildSearchFilter(q || search, ['name', 'email']);

    // Get users from database
    const { rows, count } = await User.findAndCountAll({
      where,
      limit,
      offset,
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
        q: q || search || null
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get single user by ID
const show = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }
    
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

// Create new user
const create = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

// Update user
const update = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }
    
    await user.update(req.body);
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

// Delete user
const destroy = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }
    
    await user.destroy();
    res.json({ success: true, message: 'User deleted' });
  } catch (err) {
    next(err);
  }
};

export default { index, show, create, update, destroy };
