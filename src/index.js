import express from "express";
import dotenv from "dotenv";
import dns from "dns";
import connectDB from "./db/DB.js"
import { app } from "./app.js";
// DNS Change
dns.setServers(["1.1.1.1", "8.8.8.8"])


dotenv.config()
// DB CONNECTION
connectDB()
.then(() => {
    const PORT = `${process.env.PORT} || 5000`
    app.listen(PORT, () => {
        console.log(`Server is running on PORT : ${process.env.PORT}`)
    })
})
.catch((error) => {
    console.log("MONGOOSE Connection Failed : ", error)
})

