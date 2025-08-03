import cloudinary from "../lib/cloudinary.js";
import User from "../models/message.model.js"
export const  getUserSidebar=async(req,res)=>{
    try{
        const loggedInUserId=req.user._id;
        const filteredUsers=await User.find({_id:{$ne:loggedInUserId}})
        res.status(200).json(filteredUsers)
    }catch(error){
        console.log("Error in getUsersForSidebar",error.message)
    }
}

export const getMessages= async(req,res)=>{
    try{
        const{id:userToChatId}=req.params;
        const myId=req.user._id;
        const message =await Message.find({
            $or:[
                {senderId:myId,receiverId:userToChatId},
                {senderId:userToChatId,receiverId:myId}
            ]
        })
        res.status(200).json({message})
    }catch(error){
        console.log("Error in the message fetching ",error)
    }
}

export const sendMessage= async(req,res)=>{
    try{
    const{text,image}=req.body;
    const {id:receiverId}=req.params;
    const senderId=req.user._id
    let imageUrl;
    if(image){
        const uploadResponse=await cloudinary.uploader.upload(image)
        imageUrl=uploadResponse.secure_url;
    }
    const newMessage = new Message({
        senderId,
        receiverId,
        text,
        image:imageUrl,
    });
    await newMessage.save()
}catch(error){
    return res.status(400).json({message:"Interval server problem"})
}
}