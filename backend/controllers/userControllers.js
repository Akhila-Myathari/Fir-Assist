import assist from '../models/userModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {config} from 'dotenv'

config();



//@desc register
//@route post /api/user/register
//@access public

export const register = async(req,res)=>{
    const {username,email,password} = req.body;
    if(!username || !email || !password){
        return res.json({success:false,message:"Missing Details"});
    }
    try{
        const existingUser = await assist.findOne({email:email});
        if(existingUser){
            return res.json({success:false,message:"user already exixt"});
        }
        const hashedPassword = await bcrypt.hash(password,10);

        const user = await assist.create({
            username,
            email,
            password : hashedPassword
        })
        const token = jwt.sign({
            id : user._id
        },
        process.env.JWT_SECRET,
        {expiresIn:'7d'}
    );
    res.cookie('token',token,{
        httpOnly:true,
        secure:process.env.NODE_ENV === 'production',
        sameSite:process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        maxAge: 7*24*60*60*1000
    })
    return res.json({success:true,id:user._id});

    }catch(err){
        return res.json({success:false,message:err.message});
    }
}

//@desc login
//@route /api/user/login
//@access private
export const login = async(req,res)=>{
    const {email,password} = req.body;

    if(!email || !password){
        return res.json({success:false,message:"email and password are required"});
    }

    try{
        const user = await assist.findOne({email:email});
        if(!user){
            return res.json({success:false,message:"credentials are not matched"});
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.json({success:false,message:"credentials are not matched"});
        }
        const token = await jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});

        res.cookie('token',token,{
            httpOnly:true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge:7*24*60*60*1000
        });
        
        return res.json({success:true,id:user._id});

    }catch(error){
        return res.json({success:false,message:error.message});
    }
}

export const getUser = async (req, res) => {
try{
    const id = req.user.id;
    const user = await assist.findById(id);
    if(!user){
        return res.json({success:false,message:"user not found"});
    }
   return res.json({
        success:true,
        userData:user,
        userId : id
    })
}catch(error){
    return res.json({success:false,message:error.message});
}
};

export const isAuthenticated = async(req,res)=>{
    try{
        return res.json({success:true,message:"it is Authenticated"});
    }catch(error){
        return res.json({success:false,message:error.message});
    }
}
