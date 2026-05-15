'use strict'

module.exports = (sequelize, DataTypes) =>{
    let Paciente_Tratamiento_Medico = sequelize.define('paciente_tratamiento_medico',{
        id:{
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey:true,
            allowNull: false
        },        
        createdAt:{
            type: DataTypes.DATE,
            field:'created_at',
            defaultValue: DataTypes.NOW,
            allowNull:false
        },
        updatedAt:{
            type: DataTypes.DATE,
            field:'updated_at',
            defaultValue: DataTypes.NOW,
            allowNull:false
        },
        deletedAt:{
            type: DataTypes.DATE,
            field:'deleted_at'
        },
    },{
        paranoid:true,
        freezeTableName:true,
    })
    Paciente_Tratamiento_Medico.associate = models =>{
        Paciente_Tratamiento_Medico.belongsTo(models.tratamiento);
        Paciente_Tratamiento_Medico.belongsTo(models.medico);
        Paciente_Tratamiento_Medico.belongsTo(models.paciente);
    }
    
    return Paciente_Tratamiento_Medico
}