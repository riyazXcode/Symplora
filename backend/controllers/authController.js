import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from "../models/userModel.js";
import transporter from '../config/nodemailer.js';


export const register = async (req, res) => {
    const { name, email, password, usertype} = req.body;
    if(!name || !email || !password || !usertype) {
       return res.json({success:false, message:'Missing Details'})
    }
    try{
        const existingUser = await  userModel.findOne({email});
        if(existingUser){
            return res.json({success: false, message:"User already exists"})
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new userModel({name, email, password: hashedPassword, usertype});
        await user.save();

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

        res.cookie('token', token, {
            httpOnly:true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7*24*60*60*1000
        })
        const mailOptions ={
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: 'Welcome to Symplora',
            text:`Holla!, Your account has been created with the email id: ${email} . Welcome to Symplora - The one-stop for all your symposium management requirements.`
        }

        await transporter.sendMail(mailOptions);

        return res.json({success:true})
    }
    catch (error) {
        return res.json({success:false, message:error.message})
    }
}

export const login = async (req, res) => {
    const {email, password} = req.body;
    if(!email || !password){
        return res.json({success:false, message:"Email and Password are required"})
    }
    try{
        const user = await userModel.findOne({email})
        if(!user){
            return res.json({success:false, message:"Invalid Email"})
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.json({success:false, message:"Invalid Password"})
        }

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});
        res.cookie('token', token, {
            httpOnly:true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7*24*60*60*1000
        })
        return res.json({success:true, message:"Successfully Logged in"});
    }
    catch(error){
        return res.json({success:false, message:error.message})
    }

}

export const logout = (req, res)=>{
    try{
        res.clearCookie('token',{
            httpOnly:true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        })
        return res.json({success:true, message: "logged out successfully"})
    }
    catch (error) {
        return res.json({success:false,message: error.message})
    }
}