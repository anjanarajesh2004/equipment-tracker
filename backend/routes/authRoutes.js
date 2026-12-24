const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({
                message: 'Username and password are required'
            });
        }
        const validPassword = await bcrypt.compare(
            password,
            process.env.DEMO_PASSWORD_HASH
        );
    if (
            username !== process.env.DEMO_USER ||
            !validPassword
        ) {
            return res.status(401).json({ message: 'Invalid username or password'});
        }
        const token = jwt.sign(
            { username: process.env.DEMO_USER },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.json({
            message: 'Login successful',
            token
        });
    } catch (error) {
        res.status(500).json({
            message: 'Login failed'
        });
    }
});
module.exports = router;