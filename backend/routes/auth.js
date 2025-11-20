import express from "express";
import bycrpt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

const router=express.Router();

router.post("/register",async(req,res)=>{
    const{username,email,password}=req.body;
    const hashed=await bycrpt.hash(password,10);

    db.query(
        "INSERT INTO USERS(username,email,password) VALUES (?,?,?)",[username,email,password],
        (err)=>{
            if(err) return res.status(500).json({err:err.message});
            res.json({message:"User registered!"});

    
    });
});

router.post("/login",async(req,res)=>{
    const{email,password}=req.body;
    db.query(
        "SELECT * FROM users WHERE email=?",[email],async(err,rows)=>{
            if(err||rows.length==0) return res.status(400).json({error:"Invalid credentials"});
            const user=rows[0];
            const isMatch=await bycrpt.compare(password,user.password);
            if(!isMatch) return res.status(400).json({error:"Invalid credentials"});
            const token=jwt.sign({id:user.id,email:user.email},process.env.JWT_SECRET);
            res.json({token});


        }
    )
})

export default router;