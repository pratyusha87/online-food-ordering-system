const express = require("express");
const {
  registerUser,
  loginUser,
  getCurrentUser
} = require("../controllers/authCtrl");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getCurrentUser);

module.exports = router;
