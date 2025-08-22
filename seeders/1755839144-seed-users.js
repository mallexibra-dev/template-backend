import { v4 as uuidv4 } from 'uuid';

export default {
  async up (queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert('users', [
      { id: uuidv4(), name: 'John Doe', email: 'john@example.com', created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Jane Smith', email: 'jane@example.com', created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Bob Johnson', email: 'bob@example.com', created_at: now, updated_at: now }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  }
};
