const asyncHandler = require("../../utils/asyncHandler");
const service = require("./upload.service");

exports.uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No image uploaded",
    });
  }

  const result = await service.uploadImage(req.file);

  res.status(200).json({
    success: true,
    message: "Image uploaded successfully",
    data: result,
  });
});