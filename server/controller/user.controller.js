import User from "../model/user.models.js";

export const login=async (req,res)=>{
    try{
    const {name,email,number}=req.body;
    if(!email || !name || !number){
        return res.status(400).json({success:false,message:"fill the complete information"})
    }
    const user = await User.create({
        name,
        email,
        number
    })
    return res.status(200).json({success:true,message:"successfully registred"})
    }catch(error){
        return res.status(500).json({success:false,message:"login error"})
    }
}