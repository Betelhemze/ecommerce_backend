import User from "../models/userModel.js"
import bcrypt from "bcryptjs"
//import jwt from "jsonwebtoken"

const registerUser = async (req, res) => {
    try{
   const {name, email, password} = req.body;

   //validate input
   if (!name || !email || !password){
    return res.status(400).json({message: "all fields are required"})
   }
   //check if user already exisits
   const exisitingUser = await User.findOne({email});
   if (exisitingUser){
    return res.status(400).json({message: "User already exists!"});
   }
   //create new user
   const user = new User({name, email, password});
   await user.save();
   res.status(201).json({message: "User created successfully!", 
    user:{
        id: user._id,
        name: user.name,
        email: user.email,
    },
   });
}
catch(error){
    res.status(500).json({message: "internal server error", error: error.message})
}
}
export {registerUser}