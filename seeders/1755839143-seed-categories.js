import { v4 as uuidv4 } from 'uuid';

export default {
  async up (queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert('categories', [
      { id: uuidv4(), name: 'Books', created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Electronics', created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Groceries', created_at: now, updated_at: now }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('categories', null, {});
  }
};
