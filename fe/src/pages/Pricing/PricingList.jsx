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
  getAllPricing,
  deletePricing,
} from "../../services/pricingApi";

export default function PricingList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");

  const { data = [], isLoading } = useQuery({
    queryKey: ["pricing"],
    queryFn: getAllPricing,
  });

  const deleteMutation = useMutation({
    mutationFn: deletePricing,

    onSuccess: () => {
      toast.success("Pricing Deleted");

      queryClient.invalidateQueries({
        queryKey: ["pricing"],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Unable to delete pricing"
      );
    },
  });

  const filteredPricing = data.filter((item) =>
    item.vehicleType
      .toLowerCase()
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
          Pricing Rules
        </Typography>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate("/pricing/add")}
        >
          Add Pricing
        </Button>
      </Box>

      <TextField
        fullWidth
        label="Search Vehicle Type"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Vehicle Type</strong>
              </TableCell>

              <TableCell>
                <strong>Price / Hour</strong>
              </TableCell>

              <TableCell align="center">
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredPricing.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  {item.vehicleType}
                </TableCell>

                <TableCell>
                  ₹ {item.pricePerHour}
                </TableCell>

                <TableCell align="center">
                  <IconButton
                    color="primary"
                    onClick={() =>
                      navigate(`/pricing/edit/${item.id}`)
                    }
                  >
                    <Edit />
                  </IconButton>

                  <IconButton
                    color="error"
                    onClick={() =>
                      deleteMutation.mutate(item.id)
                    }
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {filteredPricing.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  align="center"
                >
                  No Pricing Rules Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}