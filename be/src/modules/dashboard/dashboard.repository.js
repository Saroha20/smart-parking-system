const prisma = require("../../prisma/prismaClient");

const getDashboardStats = async () => {
  const [
    totalSlots,
    availableSlots,
    occupiedSlots,
    maintenanceSlots,
    totalVehicles,
    activeSessions,
    completedSessions,
    totalRevenue,
    recentSessions,
    vehicleTypes,
  ] = await Promise.all([
    prisma.parkingSlot.count(),

    prisma.parkingSlot.count({
      where: { status: "VACANT" },
    }),

    prisma.parkingSlot.count({
      where: { status: "OCCUPIED" },
    }),

    prisma.parkingSlot.count({
      where: { status: "MAINTENANCE" },
    }),

    prisma.vehicle.count(),

    prisma.parkingSession.count({
      where: { status: "ACTIVE" },
    }),

    prisma.parkingSession.count({
      where: { status: "COMPLETED" },
    }),

    prisma.parkingSession.aggregate({
      _sum: {
        amount: true,
      },
    }),

    prisma.parkingSession.findMany({
      orderBy: {
        createdAt: "desc",
      },
      take: 10,
      include: {
        vehicle: true,
        slot: true,
      },
    }),

    prisma.vehicle.groupBy({
      by: ["vehicleType"],
      _count: {
        vehicleType: true,
      },
    }),
  ]);

  const occupancyPercentage =
    totalSlots === 0
      ? 0
      : Number(((occupiedSlots / totalSlots) * 100).toFixed(2));

  return {
    summary: {
      totalSlots,
      availableSlots,
      occupiedSlots,
      maintenanceSlots,
      totalVehicles,
      activeSessions,
      completedSessions,
      totalRevenue: totalRevenue._sum.amount || 0,
      occupancyPercentage,
    },

    recentSessions,

    vehicleTypes,
  };
};

/**
 * Revenue Analytics
 */
const getRevenueAnalytics = async () => {
  const sessions = await prisma.parkingSession.findMany({
    where: {
      status: "COMPLETED",
    },
    orderBy: {
      exitTime: "asc",
    },
    select: {
      amount: true,
      exitTime: true,
    },
  });

  return sessions.map((session) => ({
    date: session.exitTime,
    revenue: session.amount || 0,
  }));
};

module.exports = {
  getDashboardStats,
  getRevenueAnalytics,
};