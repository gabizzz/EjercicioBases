'use strict';

const nodemon = require('nodemon');
const models = require('../models/index')

module.exports = {
  up:function (queryInterface, Sequelize) {
    return Promise.all([
      models.paciente.findOrCreate({
        where: {
          id: "3"
        },
        defaults:{
          nombre: "Node",
          apellido: "JS",
          email:"prueba@prueba.com.ar",
          edad:"26",
          obra_social:"Swiss Medical"
        }
      }),

      models.paciente.findOrCreate({
        where: {
          id: "4"
        },
        defaults:{
          nombre: "Raul",
          apellido: "Perez",
          email:"rperez@gmail.com.ar",
          edad:"45",
          obra_social:"OSDE"
        }
      })
    ])  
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
