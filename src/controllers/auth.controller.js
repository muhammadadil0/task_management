const userModel = require("../models/user.model");
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
async function register(req, res) {
  const { username, email, password, role } = req.body;

  const userExist = await userModel.findOne({ email });
  if (userExist) {
    return res.status(409).json({
      message: "Email already registered",
    });
  }
  const hashPassword = await bcrypt.hash(password,10)

  const user = await userModel.create({
    username,email,password:hashPassword,role
  })
  res.status(201).json({
    message:'User created successfully',
    userId: user._id
  })
}


async function login(req,res){
   const {email,password} = req.body
   const user = await userModel.findOne({email})
  
    if(!user){
        return res.status(404).json({
            message:'No User Found'
        })
    }
    const isPasswordCorrect = await bcrypt.compare(password,user.password)
    if(!isPasswordCorrect){
        return res.status(401).json({
            message:'Invalid Password'
        })
    }
      const token = jwt.sign({
        id:user._id,
        role:user.role
      } , process.env.JWT_SECRET)
      res.status(200).json({
        message:'User Login Successfully',
        userId: user._id,
        token
      })

}

async function getUser(req,res){

    const users = await userModel.find();
    res.status(200).json({
        message:'User fetch successfully',
        users
    })
}

async function profile(req,res){
  const user = await userModel.findById(req.user.id)
  res.status(200).json({
    message:'user profile ',
    user
  })
}

module.exports = {register, login,getUser,profile}
