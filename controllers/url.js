const Url = require('../models/url');
const shortid = require('shortid');

async function handleGenerateNewShortUrl(req, res) {
    try {
        const { url } = req.body;

        if (!url || typeof url !== "string" || url.trim() === "") {
            return res.status(400).json({ error: 'Invalid URL' });
        }

        const shortId = shortid();

        const newUrl = await Url.create({
            shortId,
            redirectUrl: url,
            visitHistory: [], 
        });

        const urls = await Url.find({});

        res.render("home", {
            urls,
            shortUrl: `http://localhost:3000/visit/${newUrl.shortId}`
        });

    } catch (err) {
        console.error("Error generating short URL:", err);
        return res.status(500).json({ error: 'Server error' });
    }
}

module.exports = {
    handleGenerateNewShortUrl,
};
