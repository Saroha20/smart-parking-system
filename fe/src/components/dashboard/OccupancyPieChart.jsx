import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Paper,
  Typography,
  CircularProgress,
  Box,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "../../services/dashboardApi";

const COLORS = [
  "#4CAF50",
  "#F44336",
  "#FFC107",
];

export default function OccupancyPieChart() {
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

  const chartData = [
    {
      name: "Vacant",
      value: data.summary.availableSlots,
    },
    {
      name: "Occupied",
      value: data.summary.occupiedSlots,
    },
    {
      name: "Maintenance",
      value: data.summary.maintenanceSlots,
    },
  ];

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
        Parking Occupancy
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            outerRadius={120}
            label
          >
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Paper>
  );
}