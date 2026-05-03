'use strict';

const nodemon = require('nodemon');
const models = require('../models/index')

module.exports = {
  up:function (queryInterface, Sequelize) {
    return Promise.all([
      models.medico.findOrCreate({
        where: {
          id: "1"
        },
        defaults:{
          nombre: "Marcos",
          apellido: "Amaro",
          email:"mamaro@smanchorena.com.ar",
          edad:"35",
          especialidad:"Jefe de Sala"
        }
      }),
      models.paciente.findOrCreate({
        where: {
          id: "2"
        },
        defaults:{
          nombre: "Cecilia",
          apellido: "Bossio",
          email:"cbossio@smanchorena.com.ar",
          edad:"62",
          especialidad:"Jefa Terapia"
        }
      }),

      models.paciente_medico.findOrCreate({
        where: {
          id: "1"
        },
        defaults:{
          pacienteId: "1",
          medicoId: "2"
        }
      }),
      models.paciente_medico.findOrCreate({
        where: {
          id: "2"
        },
        defaults:{
          nombre: "2",
          apellido: "1"
        }
      }),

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
