const Food = require("../models/food");

// Get all foods
exports.getAllFoods = async (req, res) => {
  try {
    const foods = await Food.find();
    res.status(200).json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get food by category
exports.getFoodByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const foods = await Food.find({ category });
    res.status(200).json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add food (admin only)
exports.addFood = async (req, res) => {
  try {
    const { name, description, price, category, image, rating, reviews, availability } = req.body;

    if (!name || !description || !price || !image) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    const food = await Food.create({
      name,
      description,
      price,
      category,
      image,
      rating: rating || 4.5,
      reviews: reviews || 0,
      availability: availability !== false
    });

    res.status(201).json({
      success: true,
      message: "Food added successfully",
      data: food
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update food
exports.updateFood = async (req, res) => {
  try {
    const { id } = req.params;
    const food = await Food.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json({
      success: true,
      message: "Food updated successfully",
      data: food
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete food
exports.deleteFood = async (req, res) => {
  try {
    const { id } = req.params;
    await Food.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "Food deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
