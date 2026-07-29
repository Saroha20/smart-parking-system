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

import { createPricing } from "../../services/pricingApi";

export default function AddPricing() {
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
    mutationFn: createPricing,

    onSuccess: () => {
      toast.success("Pricing Rule Created");

      queryClient.invalidateQueries({
        queryKey: ["pricing"],
      });

      navigate("/pricing");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to create pricing"
      );
    },
  });

  const onSubmit = (data) => {
    data.pricePerHour = Number(data.pricePerHour);
    mutate(data);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper
        sx={{
          maxWidth: 600,
          mx: "auto",
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Add Pricing Rule
        </Typography>

        <Typography color="text.secondary" mb={3}>
          Create a pricing rule for a vehicle type.
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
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

          <TextField
            fullWidth
            margin="normal"
            type="number"
            label="Price Per Hour"
            {...register("pricePerHour", {
              required: "Price is required",
            })}
            error={!!errors.pricePerHour}
            helperText={errors.pricePerHour?.message}
          />

          <Stack
            direction="row"
            spacing={2}
            justifyContent="flex-end"
            sx={{ mt: 4 }}
          >
            <Button
              variant="outlined"
              onClick={() => navigate("/pricing")}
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
                "Create Pricing"
              )}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
