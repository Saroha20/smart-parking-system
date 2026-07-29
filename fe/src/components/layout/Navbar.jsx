import { useMemo } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
  Badge,
  Paper,
} from "@mui/material";

import {
  Search,
  NotificationsNone,
  DarkMode,
} from "@mui/icons-material";

import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user } = useAuth();

  const today = useMemo(() => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, []);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "transparent",
        color: "#111827",
        backdropFilter: "blur(12px)",
        boxShadow: "none",
      }}
    >
      <Toolbar>
        <Box flex={1}>
          <Typography
            variant="h5"
            fontWeight={700}
          >
            Dashboard
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Welcome back, {user?.name}
          </Typography>
        </Box>

        <Paper
          sx={{
            width: 320,
            borderRadius: 3,
            mr: 3,
            boxShadow: "none",
            border: "1px solid #E5E7EB",
          }}
        >
          <TextField
            fullWidth
            placeholder="Search..."
            variant="standard"
            InputProps={{
              disableUnderline: true,
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={{
              px: 2,
              py: 1,
            }}
          />
        </Paper>

        <IconButton
          sx={{
            mr: 1,
          }}
        >
          <Badge
            badgeContent={3}
            color="error"
          >
            <NotificationsNone />
          </Badge>
        </IconButton>

        <IconButton
          sx={{
            mr: 3,
          }}
        >
          <DarkMode />
        </IconButton>

        <Typography
          mr={2}
          textAlign="right"
        >
          <Typography
            fontWeight={600}
          >
            {user?.name}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
          >
            {today}
          </Typography>
        </Typography>

        <Avatar
          sx={{
            bgcolor: "#2563EB",
            width: 46,
            height: 46,
          }}
        >
          {user?.name?.charAt(0)}
        </Avatar>
      </Toolbar>
    </AppBar>
  );
}