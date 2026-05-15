'use strict'

module.exports = (sequelize, DataTypes) =>{
    let Archivo_Paciente = sequelize.define('archivo_paciente',{
        id:{
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey:true,
            allowNull: false
        },       
         nombre:{
            type: DataTypes.STRING,
            allowNull: true
        }, 
         file:{
            type: DataTypes.STRING,
            allowNull: true
        }, 
        original_name:{
            type: DataTypes.STRING,
            allowNull: true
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
Archivo_Paciente.associate = models =>{
    Archivo_Paciente.belongsTo(models.paciente) 
}
    
    return Archivo_Paciente
}