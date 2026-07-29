import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Box,
  Paper,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Card,
  CardMedia,
  Stack,
  Divider,
} from "@mui/material";
import { CloudUpload } from "@mui/icons-material";
import { toast } from "react-toastify";

import { detectVehicle } from "../../services/aiApi";

export default function AIUpload() {
  const queryClient = useQueryClient();

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);

  const { mutate, isPending } = useMutation({
    mutationFn: detectVehicle,

    onSuccess: (data) => {
      setResult(data);

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });

      queryClient.invalidateQueries({
        queryKey: ["parking-slots"],
      });

      queryClient.invalidateQueries({
        queryKey: ["active-sessions"],
      });

      toast.success("Vehicle detected successfully");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "AI Detection Failed"
      );
    },
  });

  const handleFile = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleUpload = () => {
    if (!image) {
      toast.error("Please select an image");
      return;
    }

    mutate(image);
  };

  return (
    <Box p={3}>
      <Paper
        sx={{
          maxWidth: 900,
          mx: "auto",
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          mb={1}
        >
          AI Number Plate Recognition
        </Typography>

        <Typography
          color="text.secondary"
          mb={4}
        >
          Upload a vehicle image to detect its
          number plate and automatically assign
          a parking slot.
        </Typography>

        <Button
          component="label"
          variant="outlined"
          startIcon={<CloudUpload />}
        >
          Select Image

          <input
            hidden
            type="file"
            accept="image/*"
            onChange={handleFile}
          />
        </Button>

        {preview && (
          <Card sx={{ mt: 3 }}>
            <CardMedia
              component="img"
              image={preview}
              height="350"
            />
          </Card>
        )}

        <Button
          sx={{ mt: 3 }}
          variant="contained"
          onClick={handleUpload}
          disabled={isPending}
        >
          {isPending ? (
            <CircularProgress
              size={22}
              color="inherit"
            />
          ) : (
            "Detect Vehicle"
          )}
        </Button>

        {result && (
          <>
            <Divider sx={{ my: 4 }} />

            <Alert severity="success">
              Vehicle Successfully Entered
            </Alert>

            <Stack spacing={2} mt={3}>
              <Typography>
                <strong>Plate Number:</strong>{" "}
                {result.ai.data.plateNumber}
              </Typography>

              <Typography>
                <strong>Vehicle Type:</strong>{" "}
                {result.ai.data.vehicleType}
              </Typography>

              <Typography>
                <strong>Assigned Slot:</strong>{" "}
                {result.parking.slot.slotNumber}
              </Typography>

              <Typography>
                <strong>Floor:</strong>{" "}
                {result.parking.slot.floor}
              </Typography>

              <Typography>
                <strong>Status:</strong>{" "}
                {result.parking.session.status}
              </Typography>

              <Typography>
                <strong>Entry Time:</strong>{" "}
                {new Date(
                  result.parking.session.entryTime
                ).toLocaleString()}
              </Typography>
            </Stack>
          </>
        )}
      </Paper>
    </Box>
  );
}