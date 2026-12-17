import jwt from "jsonwebtoken"

export const authChck = (req,res,next)=>{
    if(req.method == "OPTIONS"){
        return next()
    }else{
        try{
            const token = req.headers.authorization.split(" ")[1]
            if(!token){
                console.log("token is required");               
            }else{
                const decodedToken = jwt.verify(token,process.env.secretkey)
                const validUser = 
            }
        }catch(err){
            console.log("Authorization error",err);
            
        }
    }
}