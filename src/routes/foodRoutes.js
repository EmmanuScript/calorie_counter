const express = require("express");
const router = express.Router();
const foodController = require("../controllers/foodController");
const { validate, schemas } = require("../utils/validation");
const authenticate = require("../middleware/authenticate");

router.post(
  "/",
  authenticate,
  validate(schemas.addFood),
  foodController.addFood
);
router.get("/daily", authenticate, foodController.getDailyIntake);
router.get("/history", authenticate, foodController.getFoodHistory);
router.get("/weekly-stats", authenticate, foodController.getWeeklyStats);
router.put(
  "/:foodId",
  authenticate,
  validate(schemas.updateFood),
  foodController.updateFood
);
router.delete("/:foodId", authenticate, foodController.deleteFood);

module.exports = router;
