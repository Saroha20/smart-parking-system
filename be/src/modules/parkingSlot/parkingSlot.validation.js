const { z } = require("zod");

const createSlotSchema = z.object({
  slotNumber: z.string().min(2),
  floor: z.number().int().positive(),
});

const updateSlotSchema = z.object({
  floor: z.number().int().positive().optional(),
  status: z.enum(["AVAILABLE", "OCCUPIED", "RESERVED", "MAINTENANCE"]).optional(),
});

module.exports = {
  createSlotSchema,
  updateSlotSchema,
};