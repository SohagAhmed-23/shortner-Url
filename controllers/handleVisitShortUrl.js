const Url = require('../models/url');

async function handleVisitShortUrl(req, res) {
    try {
        const { shortId } = req.params;

        const urlEntry = await Url.findOne({ shortId });
        if (!urlEntry) {
            return res.status(404).json({ error: 'Short URL not found' });
        }

        urlEntry.visitHistory.push({ timestamp: new Date() });
        await urlEntry.save();

        return res.redirect(urlEntry.redirectUrl);
    } catch (err) {
        console.error("Error handling short URL visit:", err);
        return res.status(500).json({ error: 'Server error' });
    }
}


async function handleAnlyticsShortUrl (req, res) {

    try{
        const { shortId } = req.params;

        const urlEntry = await Url.findOne({ shortId });
        if (!urlEntry) {
            return res.status(404).json({ error: 'Short URL not found' });
        }

        return res.status(200).json({

             click: urlEntry.visitHistory.length, 
             visitHistory: urlEntry.visitHistory });       
    }
    catch(err){
        console.error("Error handling short URL analytics:", err);
        return res.status(500).json({ error: 'Server error' });
    }

}



module.exports = {
    handleVisitShortUrl,
    handleAnlyticsShortUrl
};