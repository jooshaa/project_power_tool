const express = require("express");
const indexRoute = require('./routes/index.routes')
require("dotenv").config();



const PORT = process.env.PORT ?? 3000

const app = express()
app.use(express.json())


app.use("/api", indexRoute)

console.log("HOST:", process.env.HOST);
console.log("USER:", process.env.USERNAME);
console.log("PASS:", process.env.PASSWORD);
console.log("DB:", process.env.DB);


app.listen(PORT, ()=>{
    console.log(`server started at http://localhost:${PORT}`)
});


