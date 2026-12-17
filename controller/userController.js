import User from "../model/user.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const Register = async(req,res)=>{
    const {name,email,password,phone} = req.body
    try{
        const ExistingEmail = await User.findOne({email})
        if(ExistingEmail){
            res.status(200).json({
                status:false,
                message: "email is already existed"
            })
        }else if(!email){
            res.status(400).json({
                status:false,
                message: "email is required"
            })
        }else if(!name){
            res.status(400).json({
                status:false,
                message: "name is required"
            })
        }else if(!password){
            res.status(400).json({
                status:false,
                message: "password is required"
            })
        }else if(!phone){
            res.status(200).json({
                status:false,
                message: "phone is required"
            })
        }else{
            const saltRound = 10
            const salt = bcrypt.genSaltSync(saltRound)
            const hash = bcrypt.hashSync(password,salt)

            const newUser = new User({name,email,password : hash,phone})
            const savedUser = await newUser.save()

            res.status(200).json({
                status:true,
                message: "Registration successfull",
                data : savedUser
            })
        }
    }catch(err){
        console.log("Registration failed",err);
    }
     
}

export const login = async(req,res)=>{
    const {email,password} = req.body

    try{
        const user = await User.findOne({email})
        if(!email || !password){
            res.status(400).json({
                status:false,
                message:"email and password is must required"
            })
        }else if(!user){
            res.status(400).json({
                status:false,
                message:"user not found.."
            })
        }else{
            const isPassword = await bcrypt.compare(password,user.password)

            if(!isPassword){
                res.status(400).json({
                    status : false,
                    message : "incorrect password"
                })
            }else{
                const token = jwt.sign({userId : user._id,userRole : user.role,userEmail: user.email},process.env.secretkey,{expiresIn : "30d"})

                res.status(200).json({
                    status : false,
                    message : "login succesfully",
                    data : user,
                    acess_token : token
                })
            }
        }
    }catch(err){
        console.log("login failed",err);
    }
}
