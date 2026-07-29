import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Paper,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getRevenueAnalytics } from "../../services/dashboardApi";

export default function RevenueChart() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["revenue-analytics"],
    queryFn: getRevenueAnalytics,
  });

  const chartData = data.map((item) => ({
    date: new Date(item.date).toLocaleDateString(),
    revenue: item.revenue,
  }));

  if (isLoading) {
    return (
      <Paper sx={{ p: 3 }}>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height={300}
        >
          <CircularProgress />
        </Box>
      </Paper>
    );
  }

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
        Revenue Analytics
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#1976d2"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  );
}