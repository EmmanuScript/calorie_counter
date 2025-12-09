const Food = require("../models/Food");

const addFood = async (req, res) => {
  try {
    const foodData = req.validatedData;
    const food = new Food({
      ...foodData,
      userId: req.userId,
    });

    await food.save();

    res.status(201).json({
      message: "Food entry added successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getDailyIntake = async (req, res) => {
  try {
    const { date } = req.query;
    const queryDate = date ? new Date(date) : new Date();
    const startOfDay = new Date(queryDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(queryDate.setHours(23, 59, 59, 999));

    const foods = await Food.find({
      userId: req.userId,
      date: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
    }).sort({ createdAt: 1 });

    const totalCalories = foods.reduce((sum, food) => sum + food.calories, 0);
    const totalProtein = foods.reduce((sum, food) => sum + food.protein, 0);
    const totalCarbs = foods.reduce((sum, food) => sum + food.carbs, 0);
    const totalFats = foods.reduce((sum, food) => sum + food.fats, 0);

    const user = await req.user;
    const remaining = user.dailyGoal - totalCalories;

    res.json({
      date: queryDate.toISOString().split("T")[0],
      foods,
      totals: {
        calories: totalCalories,
        protein: totalProtein,
        carbs: totalCarbs,
        fats: totalFats,
      },
      goal: user.dailyGoal,
      remaining,
      percentageOfGoal: Math.round((totalCalories / user.dailyGoal) * 100),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getFoodHistory = async (req, res) => {
  try {
    const { limit = 30, skip = 0 } = req.query;

    const foods = await Food.find({ userId: req.userId })
      .sort({ date: -1, createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Food.countDocuments({ userId: req.userId });

    res.json({
      foods,
      pagination: {
        total,
        limit: parseInt(limit),
        skip: parseInt(skip),
        hasMore: parseInt(skip) + parseInt(limit) < total,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateFood = async (req, res) => {
  try {
    const { foodId } = req.params;
    const updates = req.validatedData;

    const food = await Food.findOne({
      _id: foodId,
      userId: req.userId,
    });

    if (!food) {
      return res.status(404).json({ error: "Food entry not found" });
    }

    Object.assign(food, updates);
    await food.save();

    res.json({
      message: "Food entry updated successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteFood = async (req, res) => {
  try {
    const { foodId } = req.params;

    const food = await Food.findOneAndDelete({
      _id: foodId,
      userId: req.userId,
    });

    if (!food) {
      return res.status(404).json({ error: "Food entry not found" });
    }

    res.json({ message: "Food entry deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getWeeklyStats = async (req, res) => {
  try {
    const endDate = new Date();
    const startDate = new Date(endDate);
    startDate.setDate(startDate.getDate() - 7);
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);

    const foods = await Food.find({
      userId: req.userId,
      date: {
        $gte: startDate,
        $lte: endDate,
      },
    });

    const stats = {};
    for (let i = 6; i >= 0; i--) {
      const date = new Date(endDate);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];

      const dayFoods = foods.filter(
        (food) => food.date.toISOString().split("T")[0] === dateStr
      );

      stats[dateStr] = {
        calories: dayFoods.reduce((sum, food) => sum + food.calories, 0),
        entries: dayFoods.length,
      };
    }

    res.json({ stats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  addFood,
  getDailyIntake,
  getFoodHistory,
  updateFood,
  deleteFood,
  getWeeklyStats,
};
