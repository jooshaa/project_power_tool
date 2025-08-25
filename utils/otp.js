
const nodemailer = require("nodemailer")
const {totp} = require("otplib")

totp.options = {step: 300}

//transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MAIL,
        pass: process.env.PASSWORD_MAIL
    }
});
const secret = process.env.OTP_SECRET_KEY


// create phase
async function sendOtp(email){
        
    const otp = totp.generate(email+ secret)
    const mailOptions = {
        from: process.env.MAIL,
        to: email,
        subject: "Your code id here",
        text: `Your code: ${otp}`
    };

    await transporter.sendMail(mailOptions)
}

//check
function verifyOtp(token, email){
    return totp.check(token, (email+secret))
}

module.exports = {sendOtp, verifyOtp}