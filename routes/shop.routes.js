
const {
    getShop,
    createShop,
    patchShop,
    deleteShop,
} = require("../controllers/shop_controller")

const router = require("express").Router()

router.get('/', getShop)
router.post('/', createShop)
router.patch('/', patchShop)
router.delete('/', deleteShop)

module.exports = router
