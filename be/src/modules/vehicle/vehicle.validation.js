const { z } = require("zod");

const createVehicleSchema = z.object({
  plateNumber: z.string().min(4),
  vehicleType: z.enum(["BIKE", "CAR", "SUV", "TRUCK"]),
});

const updateVehicleSchema = z.object({
  vehicleType: z.enum(["BIKE", "CAR", "SUV", "TRUCK"]).optional(),
});

module.exports = {
  createVehicleSchema,
  updateVehicleSchema,
};