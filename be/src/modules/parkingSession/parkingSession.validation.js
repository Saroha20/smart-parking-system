const { z } = require("zod");

const vehicleEntrySchema = z.object({
  plateNumber: z.string().min(4),
  vehicleType: z.enum(["BIKE", "CAR", "SUV", "TRUCK"]),
});

const vehicleExitSchema = z.object({
  plateNumber: z.string().min(4),
});

module.exports = {
  vehicleEntrySchema,
  vehicleExitSchema,
};