const Joi = require("joi");

const schemas = {
  register: Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "Please provide a valid email address",
      "any.required": "Email is required",
    }),
    username: Joi.string().alphanum().min(3).max(30).required().messages({
      "string.alphanum": "Username can only contain alphanumeric characters",
      "string.min": "Username must be at least 3 characters",
      "string.max": "Username cannot exceed 30 characters",
      "any.required": "Username is required",
    }),
    password: Joi.string()
      .min(8)
      .pattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/
      )
      .required()
      .messages({
        "string.pattern.base":
          "Password must contain uppercase, lowercase, number, and special character",
        "string.min": "Password must be at least 8 characters",
        "any.required": "Password is required",
      }),
    firstName: Joi.string().min(2).max(50).required(),
    lastName: Joi.string().min(2).max(50).required(),
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),

  addFood: Joi.object({
    name: Joi.string().min(1).max(100).required(),
    calories: Joi.number().integer().min(0).max(50000).required(),
    protein: Joi.number().min(0).default(0),
    carbs: Joi.number().min(0).default(0),
    fats: Joi.number().min(0).default(0),
    servingSize: Joi.string().default("1 serving"),
    mealType: Joi.string()
      .valid("breakfast", "lunch", "dinner", "snack")
      .required(),
    date: Joi.date().default(() => new Date()),
    notes: Joi.string().max(500),
  }),

  updateFood: Joi.object({
    name: Joi.string().min(1).max(100),
    calories: Joi.number().integer().min(0).max(50000),
    protein: Joi.number().min(0),
    carbs: Joi.number().min(0),
    fats: Joi.number().min(0),
    servingSize: Joi.string(),
    mealType: Joi.string().valid("breakfast", "lunch", "dinner", "snack"),
    date: Joi.date(),
    notes: Joi.string().max(500),
  }),

  updateProfile: Joi.object({
    firstName: Joi.string().min(2).max(50),
    lastName: Joi.string().min(2).max(50),
    dailyGoal: Joi.number().integer().min(500).max(10000),
  }),

  changePassword: Joi.object({
    currentPassword: Joi.string().required(),
    newPassword: Joi.string()
      .min(8)
      .pattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/
      )
      .required(),
  }),
};

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const messages = error.details.map((detail) => detail.message);
    return res.status(400).json({ errors: messages });
  }

  req.validatedData = value;
  next();
};

module.exports = {
  schemas,
  validate,
};
