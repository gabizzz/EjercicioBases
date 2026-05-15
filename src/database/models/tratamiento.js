'use strict'

module.exports = (sequelize, DataTypes) =>{
    let Tratamiento = sequelize.define('tratamiento',{
        id:{
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey:true,
            allowNull: false
        },
        tipo: {
            type : DataTypes.STRING,
            allowNull: false
        },
        detalle: {
            type : DataTypes.STRING,
            allowNull : false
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
Tratamiento.associate = models => {
    Tratamiento.hasMany(models.paciente_tratamiento_medico);
}

return Tratamiento

}