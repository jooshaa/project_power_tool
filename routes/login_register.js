const {
    register,
    check_otp,
    login,
} =  require('../controllers/login_register')

const router = require('express').Router()

router.post("/register", register),
router.post('/checkOtp', check_otp),
router.post('/login', login)


module.exports = router