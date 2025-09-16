const express = require('express');
const connectToMongoDb = require('./connect');
const urlRoutes = require('./routes/url');
const visitRoutes = require('./routes/visitRoutes');
const path = require('path');
const Url = require('./models/url');
const User = require('./routes/users');
const checkValidation = require('./middleware/validation');
const cookieParser = require('cookie-parser');


const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

connectToMongoDb('mongodb://localhost:27017/Shorturl');


app.get('/',checkValidation, async (req, res) => {
    try {
        const urls = await Url.find({});
        res.render('home', { urls });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

app.get('/signup', (req, res) => {
    try {
         res.render('signup');
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

app.get('/login', (req, res) => {
    try {
         res.render('login', {error:null});
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});



app.use('/url',checkValidation ,urlRoutes);
app.use('/visit',checkValidation,visitRoutes);
app.use('/user',User);


app.listen(PORT, () => {
    console.log(` Server running at http://localhost:${PORT}`);
});