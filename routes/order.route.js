const {
    createOrder
} = require("../controllers/order_controller")


const router = require("express").Router()

router.post("/", createOrder)



module.exports = router