const express = require("express");
const app = express();
const path = require("path");
const URL = require("./models/url.js");

// routes refference
const urlRoutes = require("./routes/url.js");
const staticRouter = require("./routes/staticRoutes.js");
const userRouter = require("./routes/user");

const { connectToMongoDB } = require("./connection.js");

connectToMongoDB("mongodb://127.0.0.1:27017/url_shortener").then(() => console.log("mongo connected"));
app.use(express.json());
app.use(express.urlencoded({extended : false}));

// routes
app.use("/url", urlRoutes);
app.use("/user",userRouter);
app.use("/",staticRouter);


// ejs 
app.set("view engine", "ejs")
app.set("views",path.resolve('./views'));

app.get('/test',async(req,res)=>{
    const allURLs = await URL.find({});
    return res.render("home",{
        urls : allURLs,
    });
})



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
