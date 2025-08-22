import { Op } from 'sequelize';

// Parse pagination from query parameters
export function parsePagination(query) {
  const page = Math.max(parseInt(query.page) || 1, 1);
  const limitInput = parseInt(query.limit) || 10;
  const limit = Math.min(Math.max(limitInput, 1), 100); // Max 100 items per page
  const offset = (page - 1) * limit;
  
  return { page, limit, offset };
}

// Parse sorting from query parameters
export function parseSort(query, allowedFields, defaultField = 'createdAt') {
  const sortBy = allowedFields.includes(query.sort) ? query.sort : defaultField;
  const orderRaw = (query.order || query.sortDir || 'desc').toString().toLowerCase();
  const order = ['asc', 'desc'].includes(orderRaw) ? orderRaw : 'desc';
  
  return { sortBy, order };
}

// Build search filter for text search
export function buildSearchFilter(searchTerm, fields) {
  if (!searchTerm || !String(searchTerm).trim()) {
    return {};
  }
  
  const likeValue = `%${searchTerm}%`;
  return {
    [Op.or]: fields.map((field) => ({
      [field]: { [Op.iLike]: likeValue }
    }))
  };
}
