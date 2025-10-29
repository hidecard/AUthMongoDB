const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');


router.get('/register', (req, res) => {
    res.render('register',{ message: null});
});

router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    if(!name || !email || !password){
        return  res.render('register', { message: 'All fields are required.' });
    }
    try{
        let user = await User.findOne({ email });
        if(user){
            return res.render('register', { message: 'Email already registered.' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        user = new User({
            name,
            email,
            password: hashedPassword,
        });
        await user.save();
        return res.redirect('/api/auth/login');
    }
    catch(err){
        console.error('Registration error:', err);
        return res.render('register', { message: 'Server error. Please try again later.' });
    }
});

router.get('/login', (req, res) => {
    res.render('login', { message: null });
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if(!email || !password){
        return res.render('login', { message: 'All fields are required.' });
    }
    try{
        const user = await User.findOne({ email });
        if(!user) return res.render('login', { message: 'IUser not found' });

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.render('login', { message: 'Invalid credentials' });

        req.session.user = user;

        return user.role === 'admin' ? res.redirect('/api/auth/dashboard') : res.redirect('/api/auth/home');

    }
    catch(err){
        return res.render('login', { message: 'Server error. Please try again later.' });
    }
})


router.get('/home', (req, res) => {
    if(!req.session.user){
        return res.redirect('/api/auth/login');
    }
    res.render('home', { user: req.session.user });
})

router.get('/dashboard', (req, res) => {
    if(!req.session.user || req.session.user.role !== 'admin'){
        return res.redirect('/api/auth/login');
    }
    res.render('dashboard', { user: req.session.user });
})
router.get('/logout', (req, res) => {
    req.session.destroy(()=> {
        res.redirect('/api/auth/login');
    });
});

module.exports = router;
