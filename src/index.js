import express from "express";
import dotenv from "dotenv";
import dns from "dns";
import connectDB from "./db/DB.js"

// DNS Change
dns.setServers(["1.1.1.1", "8.8.8.8"])
const app = express()

dotenv.config()
// DB CONNECTION

connectDB()

app.get("/", (req,res) => {
    res.send("<h1>YouTube Project is Already Started</h1>")
})

app.listen(process.env.PORT, () => {
    console.log(`Server is runnig on port : ${process.env.PORT}`)
})