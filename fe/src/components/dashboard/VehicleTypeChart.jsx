import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Paper,
  Typography,
  CircularProgress,
  Box,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "../../services/dashboardApi";

export default function VehicleTypeChart() {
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

  const chartData =
    data.vehicleTypes?.map((item) => ({
      vehicleType: item.vehicleType,
      count: item._count.vehicleType,
    })) || [];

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
        Vehicle Type Analytics
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="vehicleType" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="count"
            fill="#1976d2"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
}