const {Sequelize} = require ("sequelize");
try{
     const db= new Sequelize ("employee_db","root","",{
        host:"localhost",
        dialect: "mysql"
     });
     db.authenticate();
     console.log("connected successfully");
     module.exports=db;
}
catch(error){
    console.log("connection failed:" +error);
}
