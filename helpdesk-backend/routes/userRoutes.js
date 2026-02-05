const router = require("express").Router();
const auth = require("../middleware/auth");

const {
  getUsers,
  addUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

router.get("/", auth, getUsers);
router.post("/", auth, addUser);
router.put("/:id", auth, updateUser);
router.delete("/:id", auth, deleteUser);

module.exports = router;
