
import express from "express";
import dotenv from "dotenv"
dotenv.config()
import userRoute from "./router/userRoute.js"

import connection from "./confiq/db.js";

connection()
console.log(process.env.mongourl);


const PORT = process.env.PORT
const server = express()
server.use(express.json())
server.use("/user",userRoute)

server.listen(PORT,()=>{
    console.log("starting server",PORT);
})