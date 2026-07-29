import api from "./axios";

export const detectVehicle = async (imageFile) => {
  const formData = new FormData();

  formData.append("image", imageFile);

  const response = await api.post(
    "/ai/detect",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};