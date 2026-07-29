const prisma = require("../../prisma/prismaClient");

const createVehicle = (data) =>
  prisma.vehicle.create({ data });

const findByPlateNumber = (plateNumber) =>
  prisma.vehicle.findUnique({
    where: { plateNumber },
  });

const getAllVehicles = () =>
  prisma.vehicle.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

const getVehicleById = (id) =>
  prisma.vehicle.findUnique({
    where: { id },
  });

const updateVehicle = (id, data) =>
  prisma.vehicle.update({
    where: { id },
    data,
  });

const deleteVehicle = (id) =>
  prisma.vehicle.delete({
    where: { id },
  });

module.exports = {
  createVehicle,
  findByPlateNumber,
  getAllVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
};