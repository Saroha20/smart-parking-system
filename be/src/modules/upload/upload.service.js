const uploadImage = async (file) => {
  return {
    filename: file.filename,
    path: file.path,
    size: file.size,
  };
};

module.exports = {
  uploadImage,
};