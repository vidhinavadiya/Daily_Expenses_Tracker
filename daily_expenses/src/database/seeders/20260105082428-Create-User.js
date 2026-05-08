'use strict';

const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
        
    const hashedPassword = await bcrypt.hash('123456', 10);
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    await queryInterface.bulkInsert('users', [{
      id: uuidv4(),
      slug: 'vidhi-navadiya',
      username: 'vidhi navadiya',
      email: 'vidhinavadiya@gmail.com',
      password: hashedPassword,
      role: 'user'
    },
    {
      id: uuidv4(),
      slug: 'admin',
      username: 'admin',
      email: 'admin@gmail.com',
      password: hashedPassword,
      role: 'admin'
    }
  ])
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('users', null, {})
  }
};
