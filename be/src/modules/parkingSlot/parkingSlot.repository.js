const prisma = require("../../prisma/prismaClient");

const createSlot = (data) => {
  return prisma.parkingSlot.create({ data });
};

const findBySlotNumber = (slotNumber) => {
  return prisma.parkingSlot.findUnique({
    where: { slotNumber },
  });
};

const getAllSlots = () => {
  return prisma.parkingSlot.findMany({
    orderBy: {
      slotNumber: "asc",
    },
  });
};

const getSlotById = (id) => {
  return prisma.parkingSlot.findUnique({
    where: { id },
  });
};

const updateSlot = (id, data) => {
  return prisma.parkingSlot.update({
    where: { id },
    data,
  });
};

const deleteSlot = (id) => {
  return prisma.parkingSlot.delete({
    where: { id },
  });
};

const getAvailableSlots = () => {
  return prisma.parkingSlot.findMany({
    where: {
      status: "VACANT",
    },
    orderBy: [
      { floor: "asc" },
      { slotNumber: "asc" },
    ],
  });
};

module.exports = {
  createSlot,
  findBySlotNumber,
  getAllSlots,
  getSlotById,
  updateSlot,
  deleteSlot,
};