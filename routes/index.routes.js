const router = require("express").Router();

const userRoute = require('./login_register');
const user = require("./user");
const orderRoute = require('./order.route');
const districtRoute = require('./district.routes');
const toolRoute = require("./tool.routes")


router.use("/user", userRoute );
router.use("/user_manage", user);
router.use('/order', orderRoute);
router.use("/district", districtRoute);
router.use("/tool", toolRoute)


module.exports = router;