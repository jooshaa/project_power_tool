
const db = require('../config/db.config')
const {sendOtp, verifyOtp} = require('../utils/otp')
const { verifyHash , hashPassword} = require('../utils/crypt')
const { generateJWT } = require('../utils/jwt')



const check_otp = (req, res) => {
    const {token, email, ...rest} = req.body
   if (!token) {
        return res.status(400).json({ message: "not found token" })
    }
    
    

        if(verifyOtp(String(token), email)){
            
            
            
            const query = 
            `INSERT INTO identification (name, phone_number, email, password)
            VALUES
            (?,?,?,?)` 
            
            const hashedPass = hashPassword(rest.password)
            const values = [
                rest.name,           
                rest.phone_number,   
                email,              
                hashedPass,                 
            ];
            
            db.query(query, values, (error, result)=>{
                
                if(error){
                    res.status(400).json({
                        message: 'Error in adding'
                    })
                }

                return res.status(201).json({
                    message: "User registered", id: result.insertId
                 });
            })
        }
        
    else 
        res.status(400).json({
            message: "not found token"
           
        })
}



const register = async (req, res) => {
    const  {email, password, ...rest} = req.body


    const search = `${email}`
    const query = `SELECT email from identification WHERE email = ?`

    db.query(query, [search], (error, result)=>{
        if(error){
            console.log(error)

            return res.status(500).json({
                message: 'Error in finding'
            })
        }
        if(result.length > 0){
            return res.status(400).json({
                message: 'uset already exists'
            });

        }if (result.length == 0){
             sendOtp(email)
           
            console.log(result)
            res.status(201).json({
                message: "sended"
            })
        }
        
        
    })
   }


   const login = (req, res)=>{
    const {email, password, ...rest} = req.body

        if(!email){
        res.status(400).json({message:"email not found"})
    }
    const query = `SELECT email, password from identification WHERE email=?`

    db.query(query, [email], (error, result)=>{

        if(error){
            res.status(400).json({
                message: "error"
            })
        }
        if(result.length == 0){
            res.status(400).json({
                message: 'not found such a user'
            })
        }

        if(password){

            if(verifyHash(password, result[0].password)){
                
            res.json({
                messagae: `you are logged`,
                token: generateJWT({email, phone: rest.phone_number})
            })
            }
        }
    })

   }

   module.exports = {
    check_otp,
    register,
    login,
   }