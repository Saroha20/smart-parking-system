import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Paper,
} from "@mui/material";

const RecentSessions = ({ sessions = [] }) => {
  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: 3,
      }}
    >
      <CardContent>
        <Typography
          variant="h6"
          fontWeight={700}
          mb={3}
        >
          Recent Parking Sessions
        </Typography>

        <TableContainer component={Paper} elevation={0}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>Vehicle Number</strong>
                </TableCell>

                <TableCell>
                  <strong>Vehicle Type</strong>
                </TableCell>

                <TableCell>
                  <strong>Slot</strong>
                </TableCell>

                <TableCell>
                  <strong>Entry Time</strong>
                </TableCell>

                <TableCell>
                  <strong>Exit Time</strong>
                </TableCell>

                <TableCell align="center">
                  <strong>Status</strong>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {sessions.length > 0 ? (
                sessions.map((session) => (
                  <TableRow key={session.id}>
                    <TableCell>
                      {session.vehicleNumber}
                    </TableCell>

                    <TableCell>
                      {session.vehicleType}
                    </TableCell>

                    <TableCell>
                      {session.slotNumber}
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

                    <TableCell align="center">
                      <Chip
                        label={session.status}
                        color={
                          session.status === "ACTIVE"
                            ? "success"
                            : "default"
                        }
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    align="center"
                  >
                    No Recent Sessions Found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default RecentSessions;