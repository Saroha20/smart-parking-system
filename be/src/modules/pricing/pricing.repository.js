const prisma = require("../../prisma/prismaClient");

const createPricing = (data) =>
  prisma.pricingRule.create({ data });

const getAllPricing = () =>
  prisma.pricingRule.findMany({
    orderBy: {
      vehicleType: "asc",
    },
  });

const getPricingById = (id) =>
  prisma.pricingRule.findUnique({
    where: { id },
  });

const getPricingByVehicleType = (vehicleType) =>
  prisma.pricingRule.findUnique({
    where: { vehicleType },
  });

const updatePricing = (id, data) =>
  prisma.pricingRule.update({
    where: { id },
    data,
  });

const deletePricing = (id) =>
  prisma.pricingRule.delete({
    where: { id },
  });

module.exports = {
  createPricing,
  getAllPricing,
  getPricingById,
  getPricingByVehicleType,
  updatePricing,
  deletePricing,
};