import { Category } from '../../models/index.js';

// Get all categories
const index = async (req, res, next) => {
  try {
    const categories = await Category.findAll({ 
      order: [['name', 'asc']] 
    });
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
};

// Get single category by ID
const show = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    
    if (!category) {
      return res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
    }
    
    res.json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};

// Create new category
const create = async (req, res, next) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};

// Update category
const update = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    
    if (!category) {
      return res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
    }
    
    await category.update(req.body);
    res.json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};

// Delete category
const destroy = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);
    
    if (!category) {
      return res.status(404).json({ 
        success: false, 
        message: 'Category not found' 
      });
    }
    
    await category.destroy();
    res.json({ success: true, message: 'Category deleted' });
  } catch (err) {
    next(err);
  }
};

export default { index, show, create, update, destroy };
