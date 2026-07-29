const ApiError = require("../../utils/ApiError");
const repository = require("./vehicle.repository");

const createVehicle = async (data) => {
  const exists = await repository.findByPlateNumber(data.plateNumber);

  if (exists) {
    throw new ApiError(400, "Vehicle already exists");
  }

  return repository.createVehicle(data);
};

const getAllVehicles = () => repository.getAllVehicles();

const getVehicle = async (id) => {
  const vehicle = await repository.getVehicleById(id);

  if (!vehicle) {
    throw new ApiError(404, "Vehicle not found");
  }

  return vehicle;
};

const updateVehicle = async (id, data) => {
  await getVehicle(id);

  return repository.updateVehicle(id, data);
};

const deleteVehicle = async (id) => {
  await getVehicle(id);

  return repository.deleteVehicle(id);
};

module.exports = {
  createVehicle,
  getAllVehicles,
  getVehicle,
  updateVehicle,
  deleteVehicle,
};