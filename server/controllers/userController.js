//register a user add it later, dont forget Esha

import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import Cycle from "../models/Cycle.js";


const generateToken =(userID) =>{
    const payload =userID;
    return jwt.sign(payload, process.env.JWT_SECRET)
}

//forRgstr
export const registerUser= async (req, res) => {
    try{
        const {name, email, password} =req.body
        if(!name || !email || !password || password.length<6){
            return res.json({success: false, message: 'Meet all the criterias'})
        }

//user Already existORnot 

        const userExists = await User.findOne({email})
        if(userExists){
            return res.json({success : false, message: "User already exists"})
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({name, email,password: hashedPassword})
        const token = generateToken(user._id.toString())
        res.json({success:true, token})

    }catch (error) {
        console.log(error.message);
        res.json({success:false, message: error.message})
  }
}

//loginauser

export const loginUser =async (req, res)=>{
    try{
        const {email,password} = req.body
        const user = await User.findOne({email})
             if (!user){
                return res.json({success: false, message: "User not found"})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.json({success: false, message: "Invalid Inputs"})
        }
        const token = generateToken(user._id.toString())
        res.json({success:true, token})


    }catch(error){
        console.log(error.message);
        res.json({success:false, message: error.message})

    }
    
}

//get user data  using jwt

export const getUserData=async (req,res) =>{
    try{
        const{user} = req;
        res.json({success: true, user})

    } catch(error){
        
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}
//get all cycles for frontend

export const getCycles=async (req,res) =>{
    try{
        const cycles = await Cycle.find({isAvailable : true})
        res.json({success: true, cycles})
    } catch(error){
        
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}
//get a

