import express from "express";
import db from "../config/db.js";
import { authMiddleware } from "../middleware/auth.js";

const router=express.Router();
router.get("/",authMiddleware,(req,res)=>{
    db.query(
        "SELECT * FROM notes WHERE user_id=?",[req.user.id],(err,result)=>{
            if(err) return res.status(500).json({error:err.message});
            res.json(result);
        }
    );
});

router.post("/",authMiddleware,(req,res)=>{
    const {title,content}=req.body;
    db.query(
        "INSERT INTO notes (user_id,title,content) VALUES (?,?,?)",[req.user.id,title,content],
        (err)=>{
        if (err) return res.status(500).json({error:err.message});
        req.io.emit("note created",{user_id:req.user.id,title,content});
        res.json({message:"NOTE ADDED!"});
        }
    );
});

router.put("/:id",authMiddleware,(req,res)=>{
    const {title,content}=req.body;
    db.query(
        "UPDATE notes SET title=?,content=? WHERE id=? AND user_id=?",[title,content,req.params.id,req.user.id],
        (err)=>{
        if (err) return res.status(500).json({error:err.message});
        req.io.emit("note updated",{user_id:req.user.id,title,content});
        res.json({message:"NOTE updates!"});
        }
    );

});

router.delete("/:id", authMiddleware, (req, res) => {
  db.query(
    "DELETE FROM notes WHERE id = ? AND user_id = ?",
    [req.params.id, req.user.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      req.io.emit("note deleted", { id: req.params.id });
      res.json({ message: "Note deleted!" });
    }
  );
});

export default router;

