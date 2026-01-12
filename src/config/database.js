const  mongoose =require("mongoose");

  const connectDB =async()=>{
    await mongoose.connect("mongodb+srv://jayantbirla858_db_user:6S1glJGtKsD1iJrj@node23.4xy6e8x.mongodb.net/");
 };
 
 
 module.exports = connectDB;

 
 