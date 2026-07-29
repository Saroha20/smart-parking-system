import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  Paper,
  Typography,
  CircularProgress,
  Box,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getRevenueAnalytics } from "../../services/dashboardApi";

export default function WeeklyRevenueChart() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["weekly-revenue"],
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
          height={350}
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
        height: "100%",
      }}
    >
      <Typography
        variant="h6"
        fontWeight="bold"
        mb={2}
      >
        Weekly Revenue Trend
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={320}
      >
        <AreaChart data={chartData}>
          <defs>
            <linearGradient
              id="colorRevenue"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#1976d2"
                stopOpacity={0.8}
              />
              <stop
                offset="95%"
                stopColor="#1976d2"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#1976d2"
            fillOpacity={1}
            fill="url(#colorRevenue)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Paper>
  );
}