const {DataTypes} = require ("sequelize");
const db= require("./database");
const Student = db.define("Student",{

    employeeCode:{
        type: DataTypes.STRING,
        allowNull: false
    },

      firstname:{
        type: DataTypes.STRING,
        allowNull: false
    },
     lastname:{
        type: DataTypes.STRING,
        allowNull: false
        
    },

      gender:{
        type: DataTypes.ENUM("MALE","FEMALE"),
        allowNull: false
    },
      dateOfBirth:{
        type: DataTypes.DATEONLY,
        allowNull: false
    },
      email:{
        type: DataTypes.STRING,
        allowNull: false
    },
      phone:{
        type: DataTypes.STRING,
        allowNull: false
    },
      department:{
        type: DataTypes.STRING,
        allowNull: false
    },
      position:{
        type: DataTypes.STRING,
        allowNull: false
    },
      salary:{
        type: DataTypes.DECIMAL(12,2),
        allowNull: false
    },
      hiredDate:{
        type: DataTypes.DATEONLY,
        allowNull: false
    },
      address:{
        type: DataTypes.STRING,
        allowNull: false
    }
});
module.exports= Student;