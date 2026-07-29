import { useQuery } from "@tanstack/react-query";
import {
  Paper,
  Typography,
  CircularProgress,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

import { getDashboard } from "../../services/dashboardApi";

export default function RecentSessionsTable() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
  });

  if (isLoading) {
    return (
      <Paper sx={{ p: 3 }}>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height={350}
        >
          <CircularProgress />
        </Box>
      </Paper>
    );
  }

  const sessions = data?.recentSessions || [];

  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h6"
        fontWeight="bold"
        mb={2}
      >
        Recent Parking Sessions
      </Typography>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <b>Vehicle</b>
              </TableCell>

              <TableCell>
                <b>Vehicle Type</b>
              </TableCell>

              <TableCell>
                <b>Slot</b>
              </TableCell>

              <TableCell>
                <b>Entry Time</b>
              </TableCell>

              <TableCell>
                <b>Exit Time</b>
              </TableCell>

              <TableCell>
                <b>Amount</b>
              </TableCell>

              <TableCell>
                <b>Status</b>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {sessions.length > 0 ? (
              sessions.map((session) => (
                <TableRow key={session.id}>
                  <TableCell>
                    {session.vehicle?.vehicleNumber}
                  </TableCell>

                  <TableCell>
                    {session.vehicle?.vehicleType}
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
                    {session.exitTime
                      ? new Date(
                          session.exitTime
                        ).toLocaleString()
                      : "-"}
                  </TableCell>

                  <TableCell>
                    ₹{session.amount || 0}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={session.status}
                      color={
                        session.status === "ACTIVE"
                          ? "warning"
                          : "success"
                      }
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                >
                  No parking sessions found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}