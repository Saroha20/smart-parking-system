const asyncHandler = require("../../utils/asyncHandler");
const service = require("./pricing.service");

const {
  createPricingSchema,
  updatePricingSchema,
} = require("./pricing.validation");

exports.createPricing = asyncHandler(async (req, res) => {
  const data = createPricingSchema.parse(req.body);

  const pricing = await service.createPricing(data);

  res.status(201).json({
    success: true,
    data: pricing,
  });
});

exports.getAllPricing = asyncHandler(async (req, res) => {
  const pricing = await service.getAllPricing();

  res.json({
    success: true,
    data: pricing,
  });
});

exports.getPricing = asyncHandler(async (req, res) => {
  const pricing = await service.getPricing(req.params.id);

  res.json({
    success: true,
    data: pricing,
  });
});

exports.updatePricing = asyncHandler(async (req, res) => {
  const data = updatePricingSchema.parse(req.body);

  const pricing = await service.updatePricing(
    req.params.id,
    data
  );

  res.json({
    success: true,
    data: pricing,
  });
});

exports.deletePricing = asyncHandler(async (req, res) => {
  await service.deletePricing(req.params.id);

  res.json({
    success: true,
    message: "Pricing deleted successfully",
  });
});