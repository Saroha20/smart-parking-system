import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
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
import { toast } from "react-toastify";

import { createVehicle } from "../../services/vehicleApi";

export default function AddVehicle() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      vehicleType: "CAR",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: createVehicle,

    onSuccess: () => {
      toast.success("Vehicle Added Successfully");

      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });

      navigate("/vehicles");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to add vehicle"
      );
    },
  });

  const onSubmit = (data) => {
    mutate(data);
  };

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
          Add Vehicle
        </Typography>

        <Typography color="text.secondary" mb={3}>
          Register a new vehicle.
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
            margin="normal"
            select
            label="Vehicle Type"
            defaultValue="CAR"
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
                <CircularProgress
                  size={22}
                  color="inherit"
                />
              ) : (
                "Add Vehicle"
              )}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}