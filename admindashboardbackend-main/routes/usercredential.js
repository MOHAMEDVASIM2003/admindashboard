const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const userdetail = require('../Model/Userdetail');

const saltRounds = 10;

// REGISTER

const sendmail = require('./mailer');
router.post('/register', (req, res) => {
    const { name, password, lastname, email, gender } = req.body;

    bcrypt.hash(password, saltRounds, async (err, hash) => {
        if (err) return res.status(500).json({ error: 'Error hashing password' });

        try {
            const newUser = new userdetail({
                name,
                lastname,
                email,
                gender,
                token: hash
            });

            const output = await newUser.save();
            if (output) {
                await sendmail(email, 'Welcome to Our App!', `Hi ${name}, thank you for registering.`);

            }
            res.status(201).json({ message: 'User registered successfully' });
        } catch (err) {
            res.status(500).json({ error: 'Error saving user' });
        }
    });
});

// LOGIN
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await userdetail.findOne({ email });
    if (!user) return res.status(404).json({ message: 'No user found' });

    const validPassword = await bcrypt.compare(password, user.token);
    if (validPassword) {
        res.status(200).json({
            message: 'Login successful',
            user: { name: user.name, plan: user.plan }
        });
    } else {
        res.status(401).json({ message: 'Invalid login credentials' });
    }
});

module.exports = router;
