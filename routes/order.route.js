const {
    createOrder,
    getOrder,
    patchOrder,
    deleteOrder,
    
} = require("../controllers/order_controller")


const router = require("express").Router()

router.post("/", createOrder);
router.get("/", getOrder);
router.patch("/:id", patchOrder);
router.delete("/:id", deleteOrder)



module.exports = router