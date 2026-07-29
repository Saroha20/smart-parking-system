const prisma = require("../../prisma/prismaClient");

const findUserByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email },
  });
};

const findUserById = async (id) => {
  return await prisma.user.findUnique({
    where: { id },
  });
};

const createUser = async (userData) => {
  return await prisma.user.create({
    data: userData,
  });
};

const updatePassword = async (id, password) => {
  return await prisma.user.update({
    where: { id },
    data: { password },
  });
};

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  updatePassword,
};