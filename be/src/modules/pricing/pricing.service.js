const ApiError = require("../../utils/ApiError");
const repository = require("./pricing.repository");

const createPricing = async (data) => {
  const exists = await repository.getPricingByVehicleType(
    data.vehicleType
  );

  if (exists) {
    throw new ApiError(
      400,
      "Pricing already exists for this vehicle type"
    );
  }

  return repository.createPricing(data);
};

const getAllPricing = () =>
  repository.getAllPricing();

const getPricing = async (id) => {
  const pricing = await repository.getPricingById(id);

  if (!pricing) {
    throw new ApiError(404, "Pricing not found");
  }

  return pricing;
};

const updatePricing = async (id, data) => {
  await getPricing(id);

  return repository.updatePricing(id, data);
};

const deletePricing = async (id) => {
  await getPricing(id);

  return repository.deletePricing(id);
};

module.exports = {
  createPricing,
  getAllPricing,
  getPricing,
  updatePricing,
  deletePricing,
};