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
  deleteSlot,
  getAllSlots,
} from "../../services/slotApi";

export default function ParkingSlotList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");

  const { data = [], isLoading } = useQuery({
    queryKey: ["parking-slots"],
    queryFn: getAllSlots,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteSlot,

    onSuccess: () => {
      toast.success("Parking Slot Deleted");

      queryClient.invalidateQueries({
        queryKey: ["parking-slots"],
      });
    },

    onError: () => {
      toast.error("Unable to delete parking slot");
    },
  });

  const filteredSlots = data.filter((slot) =>
    slot.slotNumber.toLowerCase().includes(search.toLowerCase())
  );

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
      <Box
        display="flex"
        justifyContent="space-between"
        mb={3}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
        >
          Parking Slots
        </Typography>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate("/parking-slots/add")}
        >
          Add Parking Slot
        </Button>
      </Box>

      <TextField
        fullWidth
        label="Search Slot"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Slot</strong>
              </TableCell>

              <TableCell>
                <strong>Floor</strong>
              </TableCell>

              <TableCell>
                <strong>Status</strong>
              </TableCell>

              <TableCell align="center">
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredSlots.map((slot) => (
              <TableRow key={slot.id}>
                <TableCell>{slot.slotNumber}</TableCell>

                <TableCell>{slot.floor}</TableCell>

                <TableCell>
                  <Chip
                    label={slot.status}
                    color={
                      slot.status === "VACANT"
                        ? "success"
                        : slot.status === "OCCUPIED"
                        ? "error"
                        : "warning"
                    }
                  />
                </TableCell>

                <TableCell align="center">
                  <IconButton
                    color="primary"
                    onClick={() =>
                      navigate(`/parking-slots/edit/${slot.id}`)
                    }
                  >
                    <Edit />
                  </IconButton>

                  <IconButton
                    color="error"
                    onClick={() =>
                      deleteMutation.mutate(slot.id)
                    }
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {filteredSlots.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  align="center"
                >
                  No Parking Slots Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}