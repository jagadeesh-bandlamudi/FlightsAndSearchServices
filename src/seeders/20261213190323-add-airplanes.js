'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */

    await queryInterface.bulkInsert('Airplanes', [
      {
        modelNumber:"Boeing 737",
        capacity:300,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        modelNumber:"Airbus A318",
        capacity:400,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        modelNumber:"Airbus A380-800",
        capacity:300,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        modelNumber:"Boeing 5689",
        capacity:200,
        createdAt: new Date(),
        updatedAt: new Date() 
      },
    ],{})
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
