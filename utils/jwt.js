const jwt = require('jsonwebtoken')

const secret = process.env.JWT_SECRET

function generateJWT(body){
   return jwt.sign(body, secret, {expiresIn: "1h"});   
}

function verifyJWT(token){
    try{
        return jwt.verify(token, secret)
    }
    catch(err){
        return null
    }
}

module.exports = { generateJWT, verifyJWT}