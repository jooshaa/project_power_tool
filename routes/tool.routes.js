const {
    createTool,
    getTool,
    patchTool,
    deleteTool
} = require("../controllers/tool_controller")


const router = require('express').Router()

router.post("/", createTool),
router.get("/", getTool),
router.patch("/:id", patchTool),
router.delete("/:id", deleteTool)


module.exports = router