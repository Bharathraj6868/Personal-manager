const ApiError = require('../utils/ApiError');

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    // Extract error messages
    const errors = error.details.map(err => err.message);
    return next(new ApiError(400, "Validation Failed", errors));
  }
  next();
};

module.exports = validate;