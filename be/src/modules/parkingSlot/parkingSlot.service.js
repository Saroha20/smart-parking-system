const ApiError = require("../../utils/ApiError");
const repository = require("./parkingSlot.repository");

const createSlot = async (data) => {
  const exists = await repository.findBySlotNumber(data.slotNumber);

  if (exists) {
    throw new ApiError(400, "Slot already exists");
  }

  return repository.createSlot(data);
};

const getAllSlots = () => repository.getAllSlots();

const getSlot = async (id) => {
  const slot = await repository.getSlotById(id);

  if (!slot) {
    throw new ApiError(404, "Slot not found");
  }

  return slot;
};

const updateSlot = async (id, data) => {
  await getSlot(id);

  return repository.updateSlot(id, data);
};

const deleteSlot = async (id) => {
  await getSlot(id);

  return repository.deleteSlot(id);
};

module.exports = {
  createSlot,
  getAllSlots,
  getSlot,
  updateSlot,
  deleteSlot,
};