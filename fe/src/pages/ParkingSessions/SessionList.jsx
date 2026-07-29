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
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { toast } from "react-toastify";

import {
  getActiveSessions,
  vehicleExit,
} from "../../services/sessionApi";

export default function SessionList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data = [], isLoading } = useQuery({
    queryKey: ["active-sessions"],
    queryFn: getActiveSessions,
    refetchInterval: 10000,
  });

  const exitMutation = useMutation({
    mutationFn: vehicleExit,

    onSuccess: (data) => {
      toast.success(
        `Vehicle Checked Out | Amount ₹${data.amount}`
      );

      queryClient.invalidateQueries({
        queryKey: ["active-sessions"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });

      queryClient.invalidateQueries({
        queryKey: ["parking-slots"],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Vehicle Exit Failed"
      );
    },
  });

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
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4" fontWeight="bold">
          Active Parking Sessions
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/sessions/check-in")}
        >
          Vehicle Entry
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Vehicle</strong>
              </TableCell>

              <TableCell>
                <strong>Slot</strong>
              </TableCell>

              <TableCell>
                <strong>Entry Time</strong>
              </TableCell>

              <TableCell>
                <strong>Status</strong>
              </TableCell>

              <TableCell align="center">
                <strong>Action</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((session) => (
              <TableRow key={session.id}>
                <TableCell>
                  {session.vehicle?.plateNumber}
                </TableCell>

                <TableCell>
                  {session.slot?.slotNumber}
                </TableCell>

                <TableCell>
                  {new Date(
                    session.entryTime
                  ).toLocaleString()}
                </TableCell>

                <TableCell>
                  <Chip
                    label={session.status}
                    color="success"
                  />
                </TableCell>

                <TableCell align="center">
                  <Button
                    color="error"
                    variant="contained"
                    onClick={() =>
                      exitMutation.mutate({
                        plateNumber:
                          session.vehicle?.plateNumber,
                      })
                    }
                  >
                    Check Out
                  </Button>
                </TableCell>
              </TableRow>
            ))}

            {data.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"
                >
                  No Active Sessions
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}