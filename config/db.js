const mongoose = require("mongoose");
const config = require("config");

const db = config.get("mongouri");

const connectDB = async ()=>{
    try {
        await mongoose.connect(db);
        console.log("db connected :)");
    } catch (error) {
        console.log("error", error);
        process.exit(1);
    }
}

module.exports = connectDB;