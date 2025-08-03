import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/user.model.js"
import bcrypt from "bcryptjs";

export const signup=async (req,res)=>{
    const {fullName,email,password}=req.body
    try{
        if(!fullName ||!email||!password){
            res.status(400).json({message:"All fields are required"});
        }
        if(password.length<6){
            return res.status(400).json({message:"password must be at least 6 characters "})
        }
        const user=await User.findOne({email})
        if(user){
            return res.status(400).json({message:"User already exists"}); 
        }
        const salt= await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);
        const newUser=new User({
            fullName:fullName,
            email:email,
            password:hashedPassword
        })
        if(newUser){
            generateToken(newUser._id,res);
            await newUser.save();
            res.status(201).json({
                _id:newUser._id,
                fullName:newUser.fullName,
                email:newUser.email,
                profilePic:newUser.profilePic

            })
        }else{
            return res.status(400).json({message:"invalid user data"})
        }
    }catch(error){
        console.log("Error "+ error.message)
    }
};
export const login=async (req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({message:"All fields are required"});
    }
    try{
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"invalid credentials"});
        }
        const isPasswordCorrect=await bcrypt.compare(password,user.password);
        if(!isPasswordCorrect){
            return res.status(400).json({message:" incorrect password"})
        }
        generateToken(user._id,res)
        res.status(201).json({
            _id:user._id,
            fullName:user.fullName,
            email:user.email,
            profilePic:user.profilePic
        })
    }catch(error){
        console.log("Error "+ error);
    }

};
export const logout=(req,res)=>{
   try{
    res.cookie("jwt","",{maxAge:0})
    return res.status(201).json({message:"logout successfully"})
   }catch(error){
    console.log("Error"+ error);
   }
};
export const updateprofile=async (req,res)=>{
    try{
        const {profilePic}=req.body
        const userId=req.user._id
        if(!profilePic){
            return res.status(400).json({message:"profile pic not provided"})
        }
        const uploadResponse=await cloudinary.uploader.upload(profilePic)
        const updatedUser= await User.findByIdAndUpdate(userId,{profilePic:uploadResponse.secure_url},{new:true})
        return res.status(400).json({message:"profile Update"})
    }catch(error){
        console.log(error);
    }
}
export const checkAuth=(req,res)=>{
    try{
        return res.status(200).json(req.user)
    }catch(error){
        return res.status(200).json({message:"user not authorized"})
    }
}