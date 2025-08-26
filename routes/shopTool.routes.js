const {
   create_shopTool,
    get_shopTool,
    patch_shopTool,
    delete_shopTool, 
} = require ("../controllers/shopTool_controller");

const router = require("express").Router();

router.post("/", create_shopTool);
router.get("/", get_shopTool);
router.patch('/:id', patch_shopTool);
router.delete('/:id', delete_shopTool)

module.exports = router