const router = require("express").Router();

const userRoute = require('./login_register');
const user = require("./user");
const orderRoute = require('./order.route');
const districtRoute = require('./district.routes');
const toolRoute = require("./tool.routes");
const shopToolRoute = require("./shopTool.routes")
const shopRoute = require('./shop.routes')


router.use("/user", userRoute );
router.use("/user_manage", user);
router.use('/order', orderRoute);
router.use("/district", districtRoute);
router.use("/tool", toolRoute);
router.use('/shopTool', shopToolRoute);
router.use("/shop", shopRoute);


module.exports = router;