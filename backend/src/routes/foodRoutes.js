const express = require("express");
const {
  getAllFoods,
  getFoodByCategory,
  addFood,
  updateFood,
  deleteFood
} = require("../controllers/authFoodCtrl");

const router = express.Router();

router.get("/", getAllFoods);
router.get("/category/:category", getFoodByCategory);
router.post("/", addFood);
router.put("/:id", updateFood);
router.delete("/:id", deleteFood);

module.exports = router;
