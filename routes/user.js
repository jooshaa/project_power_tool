const {
    createUser,
    getUser,
    updateUser,
    deleteUser,
} = require('../controllers/user_controller');
const auth = require('../middleware/auth');  
const { route } = require('./login_register');

const router = require('express').Router();

router.post("/", auth, createUser);
router.get("/", auth, getUser);
router.patch('/', auth, updateUser)
router.delete("/:id", auth, deleteUser )

module.exports = router;