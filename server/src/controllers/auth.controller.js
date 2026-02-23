const authService = require('../services/auth.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

class AuthController {
  register = asyncHandler(async (req, res) => {
    const token = await authService.registerUser(req.body);
    res.status(201).json(new ApiResponse(201, { token }, "User registered successfully"));
  });

  login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const token = await authService.loginUser(email, password);
    res.status(200).json(new ApiResponse(200, { token }, "Login successful"));
  });
}

module.exports = new AuthController();