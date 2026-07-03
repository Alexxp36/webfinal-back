const express = require("express");
const { listUsers, createUser, updateUser, deleteUser } = require("../controllers/userController");
const { protect, authorize } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", protect, authorize("administrador", "soporte"), listUsers);
router.post("/", protect, authorize("administrador"), createUser);
router.patch("/:id", protect, authorize("administrador"), updateUser);
router.delete("/:id", protect, authorize("administrador"), deleteUser);

module.exports = router;
