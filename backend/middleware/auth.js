import jwt from "jsonwebtoken";
export const authMiddleware=(req,res,next)=>{
    const token=req.headers["authorization"]?.split(" ")[1];
    if(!token) return res.status(403).json({error:"Unauthorised"});
    jwt.verify(token,process.env.JWT_SECRET,(err,user)=>{
        if(err) return res.send(403).json({err:"Invalid token"});
        req.user=user;
        next();
         
    });
};