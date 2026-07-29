import { useState } from "react";
import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
  IconButton,
} from "@mui/material";

import {
  Dashboard,
  LocalParking,
  DirectionsCar,
  ReceiptLong,
  AttachMoney,
  SmartToy,
  Assessment,
  Logout,
  Menu,
} from "@mui/icons-material";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const drawerWidth = 270;
const collapsedWidth = 90;

const menuItems = [
  {
    text: "Dashboard",
    icon: <Dashboard />,
    path: "/dashboard",
  },
  {
    text: "Parking Slots",
    icon: <LocalParking />,
    path: "/parking-slots",
  },
  {
    text: "Vehicles",
    icon: <DirectionsCar />,
    path: "/vehicles",
  },
  {
    text: "Parking Sessions",
    icon: <ReceiptLong />,
    path: "/sessions",
  },
  {
    text: "Pricing",
    icon: <AttachMoney />,
    path: "/pricing",
  },
  {
    text: "AI Entry",
    icon: <SmartToy />,
    path: "/ai",
  },
  {
    text: "Reports",
    icon: <Assessment />,
    path: "/reports",
  },
];

export default function Sidebar() {
  const navigate = useNavigate();

  const { logout, user } = useAuth();

  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Box
      sx={{
        width: collapsed ? collapsedWidth : drawerWidth,
        transition: "0.3s",
        background: "#0F172A",
        color: "#fff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Logo */}

      <Box
        sx={{
          p: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed
            ? "center"
            : "space-between",
        }}
      >
        {!collapsed && (
          <Box>
            <Typography
              variant="h5"
              fontWeight={700}
            >
              SmartPark
            </Typography>

            <Typography
              variant="caption"
              color="gray"
            >
              Parking Management
            </Typography>
          </Box>
        )}

        <IconButton
          sx={{
            color: "#fff",
          }}
          onClick={() =>
            setCollapsed(!collapsed)
          }
        >
          <Menu />
        </IconButton>
      </Box>

      <Divider
        sx={{
          borderColor: "#1E293B",
        }}
      />

      {/* Menu */}

      <List
        sx={{
          mt: 2,
          px: 2,
          flex: 1,
        }}
      >
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={NavLink}
            to={item.path}
            sx={{
              mb: 1,
              borderRadius: 3,

              "&.active": {
                background:
                  "linear-gradient(90deg,#2563EB,#3B82F6)",
              },

              "&:hover": {
                background: "#1E40AF",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: "#fff",
                minWidth: 40,
              }}
            >
              {item.icon}
            </ListItemIcon>

            {!collapsed && (
              <ListItemText
                primary={item.text}
              />
            )}
          </ListItemButton>
        ))}
      </List>

      <Divider
        sx={{
          borderColor: "#1E293B",
        }}
      />

      {/* User */}

      <Box
        sx={{
          p: 3,
        }}
      >
        <Box
          display="flex"
          alignItems="center"
          gap={2}
        >
          <Avatar
            sx={{
              bgcolor: "#2563EB",
            }}
          >
            {user?.name?.[0] || "A"}
          </Avatar>

          {!collapsed && (
            <Box>
              <Typography
                fontWeight={600}
              >
                {user?.name}
              </Typography>

              <Typography
                variant="caption"
                color="gray"
              >
                {user?.role}
              </Typography>
            </Box>
          )}
        </Box>

        <ListItemButton
          onClick={handleLogout}
          sx={{
            mt: 3,
            borderRadius: 3,
            color: "#fff",

            "&:hover": {
              background: "#DC2626",
            },
          }}
        >
          <ListItemIcon
            sx={{
              color: "#fff",
            }}
          >
            <Logout />
          </ListItemIcon>

          {!collapsed && (
            <ListItemText primary="Logout" />
          )}
        </ListItemButton>
      </Box>
    </Box>
  );
}