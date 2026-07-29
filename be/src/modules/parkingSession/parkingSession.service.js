const prisma = require("../../prisma/prismaClient");
const ApiError = require("../../utils/ApiError");
const repository = require("./parkingSession.repository");

const vehicleEntry = async ({ plateNumber, vehicleType }) => {
  if (!plateNumber) {
    throw new ApiError(400, "Plate number is required");
  }

  // Clean OCR output
  plateNumber = plateNumber.replace(/[^A-Za-z0-9]/g, "").toUpperCase();

  console.log("========== AI Vehicle Entry ==========");
  console.log({
    plateNumber,
    vehicleType,
  });

  let vehicle = await prisma.vehicle.findUnique({
    where: {
      plateNumber,
    },
  });

  if (!vehicle) {
    vehicle = await prisma.vehicle.create({
      data: {
        plateNumber,
        vehicleType: vehicleType || "CAR",
      },
    });
  }

  const existingSession = await repository.getActiveSession(vehicle.id);

  if (existingSession) {
    throw new ApiError(
      400,
      "Vehicle already has an active parking session"
    );
  }

  const slot = await prisma.parkingSlot.findFirst({
    where: {
      status: "VACANT",
    },
    orderBy: {
      slotNumber: "asc",
    },
  });

  if (!slot) {
    throw new ApiError(400, "Parking Full");
  }

  const session = await repository.createSession({
    vehicleId: vehicle.id,
    slotId: slot.id,
    entryTime: new Date(),
    status: "ACTIVE",
  });

  await repository.updateSlotStatus(slot.id, "OCCUPIED");

  return {
    message: "Vehicle Entry Successful",
    vehicle,
    slot,
    session,
  };
};

const vehicleExit = async ({ plateNumber }) => {
  plateNumber = plateNumber.replace(/[^A-Za-z0-9]/g, "").toUpperCase();

  const session = await repository.getActiveSessionByPlate(plateNumber);

  if (!session) {
    throw new ApiError(404, "No active parking session found");
  }

  const pricing = await repository.getPricingByVehicleType(
    session.vehicle.vehicleType
  );

  if (!pricing) {
    throw new ApiError(
      404,
      "Pricing not found for this vehicle type"
    );
  }

  const exitTime = new Date();

  const durationInHours = Math.max(
    1,
    Math.ceil((exitTime - session.entryTime) / (1000 * 60 * 60))
  );

  const amount = durationInHours * pricing.pricePerHour;

  const updatedSession = await repository.updateSession(session.id, {
    exitTime,
    amount,
    status: "COMPLETED",
  });

  await repository.updateSlotStatus(session.slot.id, "VACANT");

  return {
    message: "Vehicle Exit Successful",
    durationInHours,
    amount,
    session: updatedSession,
  };
};

const getActiveSessions = async () => {
  return repository.getActiveSessions();
};

const getAllSessions = async () => {
  return repository.getAllSessions();
};

const getSession = async (id) => {
  const session = await repository.getSessionById(id);

  if (!session) {
    throw new ApiError(404, "Session not found");
  }

  return session;
};

module.exports = {
  vehicleEntry,
  vehicleExit,
  getActiveSessions,
  getAllSessions,
  getSession,
};