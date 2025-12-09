const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { validate, schemas } = require("../utils/validation");
const authenticate = require("../middleware/authenticate");

router.post("/register", validate(schemas.register), authController.register);
router.post("/login", validate(schemas.login), authController.login);
router.post("/refresh-token", authController.refreshAccessToken);
router.post("/logout", authenticate, authController.logout);
router.post(
  "/change-password",
  authenticate,
  validate(schemas.changePassword),
  authController.changePassword
);
router.get("/profile", authenticate, authController.getProfile);
router.put(
  "/profile",
  authenticate,
  validate(schemas.updateProfile),
  authController.updateProfile
);

module.exports = router;
