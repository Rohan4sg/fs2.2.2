const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);

// Protected route
router.get('/account', auth, (req, res) => {
    res.json({
        message: "Secure banking data accessed",
        userId: req.user.id
    });
});

module.exports = router;