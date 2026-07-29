const authRepository = require("./auth.repository");
const { hashPassword, comparePassword } = require("../../utils/password");
const { generateToken } = require("../../utils/jwt");
const ApiError = require("../../utils/ApiError");

const register = async (data) => {
  const { name, email, password, role } = data;

  const existingUser = await authRepository.findUserByEmail(email);

  if (existingUser) {
    throw new ApiError(409, "Email already registered");
  }

  const hashedPassword = await hashPassword(password);

  const user = await authRepository.createUser({
    name,
    email,
    password: hashedPassword,
    role,
  });

  const token = generateToken({
    id: user.id,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const login = async ({ email, password }) => {
  const user = await authRepository.findUserByEmail(email);

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  const token = generateToken({
    id: user.id,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const getProfile = async (userId) => {
  const user = await authRepository.findUserById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

const changePassword = async (
  userId,
  oldPassword,
  newPassword
) => {
  const user = await authRepository.findUserById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isPasswordValid = await comparePassword(
    oldPassword,
    user.password
  );

  if (!isPasswordValid) {
    throw new ApiError(401, "Old password is incorrect");
  }

  const hashedPassword = await hashPassword(newPassword);

  await authRepository.updatePassword(
    userId,
    hashedPassword
  );

  return null;
};

module.exports = {
  register,
  login,
  getProfile,
  changePassword,
};