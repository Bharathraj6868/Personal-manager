const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');

module.exports = function(req, res, next) {
  // Get token from header
  const token = req.header('x-auth-token');

  // Check if no token
  if (!token) {
    return next(new ApiError(401, 'No token, authorization denied'));
  }

  // Verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user; // Assumes payload is { user: { id: '...' } }
    next();
  } catch (err) {
    return next(new ApiError(401, 'Token is not valid'));
  }
};