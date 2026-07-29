const { z } = require("zod");

const createPricingSchema = z.object({
  vehicleType: z.enum(["BIKE", "CAR", "SUV", "TRUCK"]),
  pricePerHour: z.number().positive(),
});

const updatePricingSchema = z.object({
  pricePerHour: z.number().positive(),
});

module.exports = {
  createPricingSchema,
  updatePricingSchema,
};