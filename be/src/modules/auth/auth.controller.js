const authService = require("./auth.service");
const ApiResponse = require("../../utils/response");
const asyncHandler = require("../../utils/asyncHandler");

const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body);

  return ApiResponse.success(
    res,
    "User registered successfully",
    result,
    201
  );
});

const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);

  return ApiResponse.success(
    res,
    "Login successful",
    result
  );
});

const getProfile = asyncHandler(async (req, res) => {
  const result = await authService.getProfile(req.user.id);

  return ApiResponse.success(
    res,
    "Profile fetched successfully",
    result
  );
});

const changePassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  await authService.changePassword(
    req.user.id,
    oldPassword,
    newPassword
  );

  return ApiResponse.success(
    res,
    "Password changed successfully"
  );
});

module.exports = {
  register,
  login,
  getProfile,
  changePassword,
};