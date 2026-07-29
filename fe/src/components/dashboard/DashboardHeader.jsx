import { Box, Typography, Breadcrumbs, Link } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";

const DashboardHeader = () => {
  return (
    <Box
      sx={{
        mb: 4,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <Box>
        <Typography
          variant="h4"
          fontWeight={700}
        >
          Dashboard
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          Welcome to Smart Parking System Admin Panel
        </Typography>

        <Breadcrumbs sx={{ mt: 2 }}>
          <Link
            underline="hover"
            color="inherit"
            href="/dashboard"
          >
            Home
          </Link>

          <Typography color="text.primary">
            Dashboard
          </Typography>
        </Breadcrumbs>
      </Box>

      <DashboardIcon
        sx={{
          fontSize: 60,
          color: "primary.main",
        }}
      />
    </Box>
  );
};

export default DashboardHeader;