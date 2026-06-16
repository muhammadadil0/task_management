const jwt = require('jsonwebtoken');

async function isAuthenticated(req,res,next){

    const authHeader = req.headers.authorization;


    if(!authHeader){
        return res.status(401).json({
            message:'No token provided'
        })
    }
    const token = authHeader.split(' ')[1]

    try{
        const decode = jwt.verify(token,process.env.JWT_SECRET)

        req.user = decode;
        next();
    }
    catch(err){
        return res.status(403).json({
            message:'Invalid or expired token',
        
        })
    }
}

async function isAdmin(req,res,next){
if(req.user.role!=='admin'){
    res.status(403).json({
        message:'Admin access only'
    })
}
next();

}
module.exports = {isAuthenticated,isAdmin}