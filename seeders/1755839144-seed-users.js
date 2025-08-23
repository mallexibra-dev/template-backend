import bcrypt from 'bcryptjs';

export default {
  async up (queryInterface, Sequelize) {
    const now = new Date();
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash('password123', saltRounds);
    
    await queryInterface.bulkInsert('users', [
      { id: 1, name: 'John Doe', email: 'john@example.com', password: hashedPassword, role: 'user', created_at: now, updated_at: now },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', password: hashedPassword, role: 'user', created_at: now, updated_at: now },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com', password: hashedPassword, role: 'user', created_at: now, updated_at: now }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  }
};
