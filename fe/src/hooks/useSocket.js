import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import socket from "../socket/socket";

export default function useSocket() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const refreshDashboard = () => {
      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });

      queryClient.invalidateQueries({
        queryKey: ["revenue-analytics"],
      });

      queryClient.invalidateQueries({
        queryKey: ["weekly-revenue"],
      });

      queryClient.invalidateQueries({
        queryKey: ["active-sessions"],
      });

      queryClient.invalidateQueries({
        queryKey: ["parking-slots"],
      });

      queryClient.invalidateQueries({
        queryKey: ["vehicles"],
      });
    };

    socket.on("dashboard:updated", () => {
      refreshDashboard();
      toast.info("Dashboard updated");
    });

    socket.on("vehicle:entry", (session) => {
      refreshDashboard();
      toast.success(
        `${session.vehicle?.vehicleNumber || "Vehicle"} entered parking`
      );
    });

    socket.on("vehicle:exit", (session) => {
      refreshDashboard();
      toast.warning(
        `${session.vehicle?.vehicleNumber || "Vehicle"} exited parking`
      );
    });

    socket.on("slot:updated", () => {
      refreshDashboard();
    });

    return () => {
      socket.off("dashboard:updated");
      socket.off("vehicle:entry");
      socket.off("vehicle:exit");
      socket.off("slot:updated");
    };
  }, [queryClient]);
}