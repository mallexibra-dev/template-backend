import { v4 as uuidv4 } from 'uuid';

export default {
  async up (queryInterface, Sequelize) {
    const [categories] = await queryInterface.sequelize.query('SELECT id, name FROM categories ORDER BY name ASC');
    const byName = Object.fromEntries(categories.map(c => [c.name, c.id]));
    const now = new Date();
    await queryInterface.bulkInsert('products', [
      { id: uuidv4(), name: 'Clean Code', description: 'Book by Robert C. Martin', price: 300000, category_id: byName['Books'], created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Mechanical Keyboard', description: 'RGB 75% keyboard', price: 1200000, category_id: byName['Electronics'], created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Instant Coffee', description: '100 sachets', price: 85000, category_id: byName['Groceries'], created_at: now, updated_at: now }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('products', null, {});
  }
};
