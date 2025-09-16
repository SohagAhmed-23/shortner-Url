const { getUser } = require('../services/auth');

async function checkValidation(req, res, next) {
    try {
        const cookies = req.cookies;
        if (!cookies || !cookies.uid) {
           return res.render('login',{
                error: null
            });
        }

        const user = await getUser(cookies.uid); 
        if (!user) {
            return res.render('login',{
                error: "Invalid email or password"
            });
        }

        req.user = user;
        next();
    } catch (err) {
        return res.render('login',{
                error: err
            });
        
    }
}

module.exports = checkValidation;
