const USER = require('../models/users');
const { nanoid } = require('nanoid');

const  {setUser} = require('../services/auth')
const {deleteUser} = require('../services/auth');

async function handleSingupUser(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const existingUser = await USER.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already in use' });
        }

        const newUser = await USER.create({ name, email, password });

        return res.redirect('/');

     } catch (err) {
        console.error("Error signing up user:", err);
        return res.status(500).json({ error: 'Server error' });
    }
}

async function handleLogin(req,res) {
    try {
        const {email, password} = req.body;

        const user = await USER.findOne({
            email,password
        });

        if(!user) {
            return res.render('login',{
                error: "Invalid User"
            });
        }
         const sessionId = nanoid(30);
        setUser(sessionId, user);
        res.cookie("uid", sessionId);
        

        return res.redirect('/');
    }
    catch (err) {
        console.error("Error signing up user:", err);
        return res.status(500).json({ error: 'Server error' });
    }
}
async function handleLogout(req,res) {
    try{
        const cookies = req.cookies;
        if(cookies && cookies.uid){
            const uid = cookies.uid;
            res.clearCookie("uid");
            
            deleteUser(uid);
        }
        return res.redirect('/login');
    }
    catch(err){
        console.error("Error during logout:", err);
        return res.status(500).json({ error: 'Server error' });
    }
}   

module.exports = {
    handleSingupUser,
    handleLogin,
    handleLogout

};