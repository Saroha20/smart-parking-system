import { useMemo, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  IconButton,
  Chip,
  CircularProgress,
  Alert,
  Button,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import {
  getAllSlots,
  deleteSlot,
} from "../../services/slotApi";

const ParkingSlotList = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");

  const {
    data: slots = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["parking-slots"],
    queryFn: getAllSlots,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteSlot,
    onSuccess: () => {
      toast.success("Slot deleted successfully");
      queryClient.invalidateQueries({
        queryKey: ["parking-slots"],
      });
    },
    onError: (err) => {
      toast.error(
        err.response?.data?.message || "Delete failed"
      );
    },
  });

  const filteredSlots = useMemo(() => {
    return slots.filter((slot) =>
      slot.slotNumber
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [slots, search]);

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 8,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">
        Failed to load parking slots.
      </Alert>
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
        <Typography
          variant="h4"
          fontWeight={700}
        >
          Parking Slots
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() =>
            navigate("/parking-slots/add")
          }
        >
          Add Slot
        </Button>
      </Box>

      <TextField
        fullWidth
        placeholder="Search Slot Number..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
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
                <TableCell>
                  {slot.slotNumber}
                </TableCell>

                <TableCell>
                  {slot.floor}
                </TableCell>

                <TableCell>
                  <Chip
                    label={slot.status}
                    color={
                      slot.status === "VACANT"
                        ? "success"
                        : slot.status ===
                          "OCCUPIED"
                        ? "error"
                        : "warning"
                    }
                  />
                </TableCell>

                <TableCell align="center">
                  <IconButton
                    color="primary"
                    onClick={() =>
                      navigate(
                        `/parking-slots/edit/${slot.id}`
                      )
                    }
                  >
                    <EditIcon />
                  </IconButton>

                  <IconButton
                    color="error"
                    onClick={() =>
                      deleteMutation.mutate(slot.id)
                    }
                  >
                    <DeleteIcon />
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
export default ParkingSlotList;