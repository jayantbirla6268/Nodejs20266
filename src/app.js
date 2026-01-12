 

const express=require("express");
const connectDB = require("./config/database");
const User = require("./model/user");
const mongoose=require("mongoose");
const { generateAccesToken, generateRefreshToken } = require("./utils/token");
const jwt=require("jsonwebtoken");
const app= express();
app.use(express.json());//mid
 
 connectDB();

app.post("/signup",async(req,res)=>{
    try{
const {firstname,lastname,emailid,password}=req.body;
const user = new User({
      firstname,lastname,emailid,password
    
    });



    //  const user= new User ({
    //     firstname:"ram",
    //     lastname:"kumar",
    //     emailid:"rambirla123@gamil.com",
    //     password:"Ram1234",

    //  });  
    await user.save();
    res.send("user added sucessfully");
    
}
catch(err){
    res.status(400).send("error:"+err.message);
}

});
 
//login api
app.post("/login",async(req,res)=>{
  try{
    const{emailid,password}=req.body;//accesing data from body
    const user= await User.findOne({emailid:emailid});
    if(!user){
      throw new Error("user not found");
    }
    const isPasswordValid = await(password,user.password);
    if(isPasswordValid){
   res.send("login successfull");
  }
  else{
    throw new Error("invaid password");
  }
  //assuming password is valid
  const accessToken=generateAccesToken(user);
  const refreshToken=generateRefreshToken(user);
  res.json({accessToken,refreshToken});
}
catch(err){
  res.status(400).send("error:"+err.message);
}
});

 


//post refresh token api

app.post("/refresh-token", (req, res) => {
 
 try{
  if (!token) {
  return res.status(401).send("Token missing");
}

return res.send("Success");
 
  const { refreshToken } = req.body;


  if (!refreshToken) {
    return res.status(401).send("Refresh token required");
  }

  jwt.verify(refreshToken, "REFRESH_SECRET", (err, decoded) => {
    if (err) {
      return res.status(403).send("Invalid refresh token");
    }

    return res.send("New access token");
  })
} catch(err){
  res.status(400).send("error:"+err.message);
}
   
  });
 







app.listen(3000,()=>{
 console.log("server started at port 3000");
});

//73uMA8S5YEIIH71D
//jayantbirla858_db_user
//mongodb+srv://jayantbirla858_db_user:73uMA8S5YEIIH71D@cnode2026.jtcfsel.mongodb.net/


// 
//vCtMzhrBK34cFUSr
//jayantbirla858_db_user
//mongodb+srv://<db_username>:<db_password>@node22.xdfdvbb.mongodb.net/



//6S1glJGtKsD1iJrj
//mongodb+srv://jayantbirla858_db_user:6S1glJGtKsD1iJrj@node23.4xy6e8x.mongodb.net/