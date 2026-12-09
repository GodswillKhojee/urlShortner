const express = require("express");
const app = express();
const urlRoutes = require("./routes/url.js");
const URL = require("./models/url.js");

const { connectToMongoDB } = require("./connection.js");

connectToMongoDB("mongodb://127.0.0.1:27017/url_shortener").then(() => console.log("mongo connected"));
app.use(express.json());
app.use("/url", urlRoutes);

app.get('/:shortId', async (req, res) => {
    try {
        const shortId = req.params.shortId;
        const entry = await URL.findOneAndUpdate({
            shortId
        }, {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                }
            }
        }) 
        if(!entry) return res.status(404).send("shortid not found!!")
        res.redirect(entry.redirectURL);
        
    } catch (error) {
        console.log(error);
        res.status(500).send("server error");
    }
})

const PORT = 8001;


app.listen(PORT, () => console.log(`server is working at port: ${PORT}`))
