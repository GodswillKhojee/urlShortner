const express = require("express");
const app = express();
const urlRoutes = require("./routes/url.js")

const connectDb = require("./config/db.js");
connectDb();
app.use("/url",urlRoutes);
const PORT = 8001;




app.listen(PORT, ()=> console.log(`Server started on port ${PORT}`))
