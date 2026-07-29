import {
  Grid,
  Paper,
  Typography,
  Box,
  CircularProgress,
  LinearProgress,
} from "@mui/material";

import {
  AttachMoney,
  DirectionsCar,
  LocalParking,
  Sensors,
  TrendingUp,
  ArrowUpward,
} from "@mui/icons-material";

import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "../../services/dashboardApi";

const cardConfig = [
  {
    title: "Revenue",
    key: "totalRevenue",
    prefix: "₹",
    icon: <AttachMoney />,
    color: "#2563EB",
    subtitle: "Today's Collection",
  },
  {
    title: "Vehicles",
    key: "totalVehicles",
    icon: <DirectionsCar />,
    color: "#10B981",
    subtitle: "Registered Vehicles",
  },
  {
    title: "Parking Slots",
    key: "totalSlots",
    icon: <LocalParking />,
    color: "#F59E0B",
    subtitle: "Total Capacity",
  },
  {
    title: "Active Sessions",
    key: "activeSessions",
    icon: <Sensors />,
    color: "#EF4444",
    subtitle: "Vehicles Inside",
  },
];

function DashboardCard({
  title,
  value,
  prefix,
  icon,
  color,
  subtitle,
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 4,
        height: 180,
        position: "relative",
        overflow: "hidden",
        border: "1px solid #E5E7EB",
        transition: ".35s",

        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 25px 60px rgba(0,0,0,.10)",
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: -35,
          right: -35,
          width: 120,
          height: 120,
          borderRadius: "50%",
          bgcolor: color,
          opacity: .08,
        }}
      />

      <Box
        display="flex"
        justifyContent="space-between"
      >
        <Box>
          <Typography
            color="text.secondary"
            fontWeight={600}
          >
            {title}
          </Typography>

          <Typography
            variant="h3"
            mt={2}
            fontWeight={700}
          >
            {prefix}
            {value}
          </Typography>

          <Typography
            mt={1}
            color="text.secondary"
          >
            {subtitle}
          </Typography>
        </Box>

        <Box
          sx={{
            width: 62,
            height: 62,
            borderRadius: 3,
            bgcolor: color,
            color: "#fff",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {icon}
        </Box>
      </Box>

      <Box mt={3}>
        <Box
          display="flex"
          justifyContent="space-between"
        >
          <Typography
            variant="body2"
            color="success.main"
            fontWeight={600}
          >
            <ArrowUpward
              sx={{
                fontSize: 16,
                mr: .5,
              }}
            />
            +12%
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Last 24 hours
          </Typography>
        </Box>

        <LinearProgress
          variant="determinate"
          value={70}
          sx={{
            mt: 1,
            height: 8,
            borderRadius: 5,
          }}
        />
      </Box>
    </Paper>
  );
}

export default function DashboardCards() {
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
  });

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        my={6}
      >
        <CircularProgress />
      </Box>
    );
  }

  const summary = data.summary;

  return (
    <Grid container spacing={3}>
      {cardConfig.map((card) => (
        <Grid
          item
          xs={12}
          sm={6}
          lg={3}
          key={card.title}
        >
          <DashboardCard
            {...card}
            value={summary[card.key]}
          />
        </Grid>
      ))}
    </Grid>
  );
}