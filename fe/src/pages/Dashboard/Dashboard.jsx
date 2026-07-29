import { Box, Grid, Typography } from "@mui/material";

import DashboardCards from "../../components/dashboard/DashboardCards";
import RevenueChart from "../../components/dashboard/RevenueChart";
import OccupancyPieChart from "../../components/dashboard/OccupancyPieChart";
import VehicleTypeChart from "../../components/dashboard/VehicleTypeChart";
import WeeklyRevenueChart from "../../components/dashboard/WeeklyRevenueChart";
import RecentSessionsTable from "../../components/dashboard/RecentSessionsTable";
import useSocket from "../../hooks/useSocket";

export default function Dashboard() {
  useSocket();
  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Smart Parking Dashboard
      </Typography>

      {/* KPI Cards */}
      <DashboardCards />

      {/* Charts */}
      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={8}>
          <RevenueChart />
        </Grid>

        <Grid item xs={12} lg={4}>
          <OccupancyPieChart />
        </Grid>

        <Grid item xs={12} md={6}>
          <VehicleTypeChart />
        </Grid>

        <Grid item xs={12} md={6}>
          <WeeklyRevenueChart />
        </Grid>

        {/* Recent Sessions */}
        <Grid item xs={12}>
          <RecentSessionsTable />
        </Grid>
      </Grid>
    </Box>
  );
}