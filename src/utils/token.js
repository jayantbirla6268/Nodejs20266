const jwt =require('jsonwebtoken');

const generateAccesToken=(user)=>{
    return jwt.sign({id:user._id,emailid:user.emailid},
        "ACCESS_TOKEN",{expiresIn:"15m"}
    )
};

const generateRefreshToken=(user)=>{
    return jwt.sign({id:user._id,emailid:user.emailid},
        "REFRESH_TOKEN",{expiresIn:"7D"}
        
    );
};
module.exports={generateAccesToken,generateRefreshToken};