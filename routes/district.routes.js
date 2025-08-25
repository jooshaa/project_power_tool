const { 
    createDistrict,
    getDistrict,
    patchDistrict,
    deleteDistrict,

 } = require("../controllers/district_controller");

const router = require('express').Router();

router.post("/", createDistrict);
router.get("/", getDistrict);
router.patch("/:id", patchDistrict);
router.delete("/:id", deleteDistrict);


module.exports = router