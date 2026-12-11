// const crypto = require("crypto");
const URL = require("../models/url");
const { nanoid } = require("nanoid");

async function handleGenerateNewShortURL(req, res) {
    try {
        const body = req.body;
        if (!body?.url) {
            return res.status(400).json({ error: "url is required" });
        }

        // const shortID = crypto.randomBytes(6).toString("base64url");
        const shortID = nanoid(8);
        await URL.create({
            shortId: shortID,
            redirectURL: body.url,
            visitHistory: [],
        });
        const urls = await URL.find({});
        return res.render("home", {
            id: shortID,
            urls,
            baseUrl: `${req.protocol}://${req.get("host")}`
        });
    } catch (error) {
        console.error("Failed to create short URL", error);
        return res.status(500).json({ error: "Failed to create short URL" });
    }
}
async function handleGetAnalytics(req, res) {
    try {
        const shortId = req.params.shortId;
        const result = await URL.findOne({ shortId });
        if (!result) {
            return res.status(404).json({ error: "short url not found" });
        }

        return res.json({
            totalClicks: result.visitHistory.length,
            analytics: result.visitHistory,
        })

    }
    catch (error) {
        console.error("Failed to get the details of url", error);
        return res.status(500).json({ error: "Failed to get the details of url" });
    }
}
module.exports = {
    handleGenerateNewShortURL,
    handleGetAnalytics
}