import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  CircularProgress,
  Stack,
} from "@mui/material";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";

import {
  getVehicle,
  updateVehicle,
} from "../../services/vehicleApi";

export default function EditVehicle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { data, isLoading } = useQuery({
    queryKey: ["vehicle", id],
    queryFn: () => getVehicle(id),
  });

  useEffect(() => {
    if (data) {
      reset({
        vehicleNumber: data.vehicleNumber,
        ownerName: data.ownerName,
        vehicleType: data.vehicleType,
      });
    }
  }, [data, reset]);

  const { mutate, isPending } = useMutation({
    mutationFn: (formData) => updateVehicle(id, formData),

    onSuccess: () => {
      toast.success("Vehicle Updated Successfully");

      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });

      queryClient.invalidateQueries({
        queryKey: ["vehicle", id],
      });

      navigate("/vehicles");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to update vehicle"
      );
    },
  });

  const onSubmit = (formData) => {
    mutate(formData);
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Paper
        sx={{
          maxWidth: 700,
          mx: "auto",
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Edit Vehicle
        </Typography>

        <Typography color="text.secondary" mb={3}>
          Update vehicle details.
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            margin="normal"
            label="Vehicle Number"
            {...register("vehicleNumber", {
              required: "Vehicle Number is required",
            })}
            error={!!errors.vehicleNumber}
            helperText={errors.vehicleNumber?.message}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Owner Name"
            {...register("ownerName", {
              required: "Owner Name is required",
            })}
            error={!!errors.ownerName}
            helperText={errors.ownerName?.message}
          />

          <TextField
            fullWidth
            select
            margin="normal"
            label="Vehicle Type"
            {...register("vehicleType")}
          >
            <MenuItem value="CAR">CAR</MenuItem>
            <MenuItem value="BIKE">BIKE</MenuItem>
            <MenuItem value="SUV">SUV</MenuItem>
            <MenuItem value="TRUCK">TRUCK</MenuItem>
          </TextField>

          <Stack
            direction="row"
            spacing={2}
            justifyContent="flex-end"
            sx={{ mt: 4 }}
          >
            <Button
              variant="outlined"
              onClick={() => navigate("/vehicles")}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              type="submit"
              disabled={isPending}
            >
              {isPending ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                "Update Vehicle"
              )}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}