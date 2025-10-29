require ('dotenv').config();
const express = require('express');
const session = require('express-session');
const mongoose = require('./config/db');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('views'));

app.set('view engine', 'ejs');

app.use(session({
    secret: process.env.JWT_SECRET || 'default_secret',
    resave: false,
    saveUninitialized: true,
}))

app.use('/api/auth', authRoutes);

app.get('/',(req, res) => {
    res.render('login', { message: null });
})
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});