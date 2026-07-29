import React from "react";
import ReactDOM from "react-dom/client";

import "@fontsource/inter";
import "react-toastify/dist/ReactToastify.css";

import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { ToastContainer } from "react-toastify";

import App from "./App";
import theme from "./theme/theme";

// Import AuthProvider
import { AuthProvider } from "./context/AuthContext";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthProvider>
            <App />

            <ToastContainer
              position="top-right"
              autoClose={2500}
              newestOnTop
              closeOnClick
              pauseOnHover
              draggable
              theme="light"
            />
          </AuthProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeProvider>
  </React.StrictMode>
);