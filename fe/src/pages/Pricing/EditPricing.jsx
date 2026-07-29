import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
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
  getPricing,
  updatePricing,
} from "../../services/pricingApi";

export default function EditPricing() {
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
    queryKey: ["pricing", id],
    queryFn: () => getPricing(id),
  });

  useEffect(() => {
    if (data) {
      reset({
        vehicleType: data.vehicleType,
        pricePerHour: data.pricePerHour,
      });
    }
  }, [data, reset]);

  const { mutate, isPending } = useMutation({
    mutationFn: (formData) =>
      updatePricing(id, {
        pricePerHour: Number(formData.pricePerHour),
      }),

    onSuccess: () => {
      toast.success("Pricing Updated Successfully");

      queryClient.invalidateQueries({
        queryKey: ["pricing"],
      });

      navigate("/pricing");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to update pricing"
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
          maxWidth: 600,
          mx: "auto",
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Edit Pricing Rule
        </Typography>

        <Typography color="text.secondary" mb={3}>
          Update the hourly parking price.
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            margin="normal"
            label="Vehicle Type"
            value={data?.vehicleType || ""}
            InputProps={{
              readOnly: true,
            }}
          />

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
                "Update Pricing"
              )}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}