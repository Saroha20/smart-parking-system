import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";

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

import { vehicleEntry } from "../../services/sessionApi";

export default function VehicleEntry() {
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
    mutationFn: vehicleEntry,

    onSuccess: (data) => {
      toast.success(
        `Vehicle Entered Successfully\nSlot Assigned: ${data.slot.slotNumber}`
      );

      queryClient.invalidateQueries({
        queryKey: ["active-sessions"],
      });

      queryClient.invalidateQueries({
        queryKey: ["parking-slots"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });

      navigate("/sessions");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Vehicle Entry Failed"
      );
    },
  });

  const onSubmit = (formData) => {
    mutate(formData);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper
        sx={{
          maxWidth: 650,
          mx: "auto",
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Vehicle Entry
        </Typography>

        <Typography color="text.secondary" mb={3}>
          Register a vehicle and assign a parking slot.
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            margin="normal"
            label="Vehicle Plate Number"
            placeholder="HR26AB1234"
            {...register("plateNumber", {
              required: "Plate Number is required",
            })}
            error={!!errors.plateNumber}
            helperText={errors.plateNumber?.message}
          />

          <TextField
            fullWidth
            select
            margin="normal"
            label="Vehicle Type"
            defaultValue="CAR"
            {...register("vehicleType")}
          >
            <MenuItem value="BIKE">BIKE</MenuItem>
            <MenuItem value="CAR">CAR</MenuItem>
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
              onClick={() => navigate("/sessions")}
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
                "Check In Vehicle"
              )}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}