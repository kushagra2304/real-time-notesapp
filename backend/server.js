import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import {Server} from "socket.io";

import authRoutes from "./routes/auth.js";
import notesRoutes from "./routes/notes.js";
import { socketHandler } from "./socket/index.js";

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());

const server=http.createServer(app);
const io=new Server(server,{
    cors:{
        origin:"*"
    },
}
)

app.use((req,res,next)=>{
    req.io=io;
    next();
});

app.use("/auth",authRoutes);
app.use("/notes",notesRoutes);
socketHandler(io);

const PORT=process.env.PORT||5000;

server.listen(process.env.PORT,()=>{
    console.log(`Server is running on ${PORT}`);

});