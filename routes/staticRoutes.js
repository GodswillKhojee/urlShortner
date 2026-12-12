const express = require("express");
const router = express.Router();
const URL = require("../models/url");

router.get('/',async (req,res)=>{
    try {
        const allurls = await URL.find({});
        return res.render("home", {
            urls: allurls,
            baseUrl: `${req.protocol}://${req.get("host")}`
        });
    } catch (error) {
        console.error("Failed to load URLs", error);
        return res.status(500).send("Failed to load URLs");
    }
})

router.get("/signup", (req,res)=>{
    return res.render("signup");
})
router.get("/login", (req,res)=>{
    return res.render("login");
})

module.exports = router;