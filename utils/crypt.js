const bcrypt = require("bcrypt")
const { log } = require("node:console")

function hashPassword(password){
    const salt = 10
    const hashedPassword = bcrypt.hashSync(password, salt)
    console.log(hashedPassword);
    
    return hashedPassword
}

function verifyHash(password, hashedPassword){
    const isTrue = bcrypt.compareSync(password, hashedPassword)
    return isTrue
}

module.exports = {hashPassword, verifyHash}

