const express = require("express");
const app = express();

const connectDb = require("./config/db.js");
connectDb();

app.use(express.json());

const PORT = process.env.port || 5000;

app.get("/",((req,res)=> res.send("hello server")));

app.listen(PORT, ()=> console.log(`Server started on port ${PORT}`))
