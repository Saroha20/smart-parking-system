import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import {
  Add,
  Delete,
  Edit,
} from "@mui/icons-material";

import { toast } from "react-toastify";

import {
  getAllVehicles,
  deleteVehicle,
} from "../../services/vehicleApi";

export default function VehicleList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");

  const { data = [], isLoading } = useQuery({
    queryKey: ["vehicles"],
    queryFn: getAllVehicles,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteVehicle,

    onSuccess: () => {
      toast.success("Vehicle Deleted");

      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Unable to delete vehicle"
      );
    },
  });

  const filteredVehicles = data.filter((vehicle) =>
    vehicle.vehicleNumber
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4" fontWeight="bold">
          Vehicles
        </Typography>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate("/vehicles/add")}
        >
          Add Vehicle
        </Button>
      </Box>

      <TextField
        fullWidth
        label="Search Vehicle Number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Vehicle Number</strong>
              </TableCell>

              <TableCell>
                <strong>Owner</strong>
              </TableCell>

              <TableCell>
                <strong>Type</strong>
              </TableCell>

              <TableCell align="center">
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredVehicles.map((vehicle) => (
              <TableRow key={vehicle.id}>
                <TableCell>{vehicle.vehicleNumber}</TableCell>

                <TableCell>{vehicle.ownerName}</TableCell>

                <TableCell>
                  <Chip
                    label={vehicle.vehicleType}
                    color="primary"
                  />
                </TableCell>

                <TableCell align="center">
                  <IconButton
                    color="primary"
                    onClick={() =>
                      navigate(`/vehicles/edit/${vehicle.id}`)
                    }
                  >
                    <Edit />
                  </IconButton>

                  <IconButton
                    color="error"
                    onClick={() =>
                      deleteMutation.mutate(vehicle.id)
                    }
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {filteredVehicles.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No Vehicles Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}