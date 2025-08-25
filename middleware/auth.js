const {verifyJWT} = require("../utils/jwt")

function auth(req, res, next){
    const token = req.headers.authorization.split(" ")[1];
    
    if(!token){
         res.status(401).json({
            message: 'token not found'
        })
    }
        const decoded = verifyJWT(token)

        if(!decoded){
            return res.status(401).json({
                message: "invalid token"
            })
        }
    
        req.user = decoded
        next()
}

module.exports = auth