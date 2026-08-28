import express from "express";
import dotenv from "dotenv"

const app = express()

dotenv.config()

app.get("/", (req,res) => {
    res.send("<h1>YouTube Project is Already Started</h1>")
})

app.listen(process.env.PORT, () => {
    console.log(`Server is runnig on port : ${process.env.PORT}`)
})