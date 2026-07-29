const prisma = require("../../prisma/prismaClient");

const createSession = (data) =>
  prisma.parkingSession.create({ data });

const getActiveSession = (vehicleId) =>
  prisma.parkingSession.findFirst({
    where: {
      vehicleId,
      status: "ACTIVE",
    },
    include: {
      vehicle: true,
      slot: true,
    },
  });

const updateSession = (id, data) =>
  prisma.parkingSession.update({
    where: { id },
    data,
  });


const getActiveSessionByPlate = (plateNumber) =>
  prisma.parkingSession.findFirst({
    where: {
      status: "ACTIVE",
      vehicle: {
        plateNumber,
      },
    },
    include: {
      vehicle: true,
      slot: true,
    },
  });

const getPricingByVehicleType = (vehicleType) =>
  prisma.pricingRule.findUnique({
    where: {
      vehicleType,
    },
  });

const updateSlotStatus = (slotId, status) =>
  prisma.parkingSlot.update({
    where: {
      id: slotId,
    },
    data: {
      status,
    },
  });
const getActiveSessions = () =>
  prisma.parkingSession.findMany({
    where: {
      status: "ACTIVE",
    },
    include: {
      vehicle: true,
      slot: true,
    },
    orderBy: {
      entryTime: "desc",
    },
  });

const getAllSessions = () =>
  prisma.parkingSession.findMany({
    include: {
      vehicle: true,
      slot: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

const getSessionById = (id) =>
  prisma.parkingSession.findUnique({
    where: { id },
    include: {
      vehicle: true,
      slot: true,
    },
  });

module.exports = {
  createSession,
  getActiveSession,
  getActiveSessionByPlate,
  getActiveSessions,
  getPricingByVehicleType,
  updateSession,
  updateSlotStatus,
  getAllSessions,
getSessionById,
};