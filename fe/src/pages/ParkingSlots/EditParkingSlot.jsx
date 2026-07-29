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
} from "@mui/material";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";

import { getSlot, updateSlot } from "../../services/slotApi";

const EditParkingSlot = () => {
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
    queryKey: ["parking-slot", id],
    queryFn: () => getSlot(id),
  });

  useEffect(() => {
    if (data) {
      reset({
        slotNumber: data.slotNumber,
        floor: data.floor,
        status: data.status,
      });
    }
  }, [data, reset]);

  const mutation = useMutation({
    mutationFn: (formData) => updateSlot(id, formData),

    onSuccess: () => {
      toast.success("Parking Slot Updated");

      queryClient.invalidateQueries({
        queryKey: ["parking-slots"],
      });

      queryClient.invalidateQueries({
        queryKey: ["parking-slot", id],
      });

      navigate("/parking-slots");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to update parking slot"
      );
    },
  });

  const onSubmit = (formData) => {
    mutation.mutate(formData);
  };

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        mt={5}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Paper
        sx={{
          maxWidth: 600,
          mx: "auto",
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          mb={3}
        >
          Edit Parking Slot
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            margin="normal"
            label="Slot Number"
            {...register("slotNumber", {
              required: "Slot Number is required",
            })}
            error={!!errors.slotNumber}
            helperText={errors.slotNumber?.message}
          />

          <TextField
            fullWidth
            margin="normal"
            type="number"
            label="Floor"
            {...register("floor", {
              required: "Floor is required",
              valueAsNumber: true,
            })}
            error={!!errors.floor}
            helperText={errors.floor?.message}
          />

          <TextField
            fullWidth
            select
            margin="normal"
            label="Status"
            {...register("status")}
          >
            <MenuItem value="VACANT">VACANT</MenuItem>
            <MenuItem value="OCCUPIED">OCCUPIED</MenuItem>
            <MenuItem value="MAINTENANCE">MAINTENANCE</MenuItem>
          </TextField>

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 3, height: 50 }}
            type="submit"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <CircularProgress
                size={24}
                color="inherit"
              />
            ) : (
              "Update Parking Slot"
            )}
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default EditParkingSlot;