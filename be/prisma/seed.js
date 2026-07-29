require("dotenv").config();
const { PrismaPg } = require("@prisma/adapter-pg");
const { Pool } = require("pg");
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

module.exports = prisma;
async function main() {
  console.log("🌱 Seeding database...");

  // Create Admin User
  const hashedPassword = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: {
      email: "admin@parking.com",
    },
    update: {},
    create: {
      name: "Admin",
      email: "admin@parking.com",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  // Parking Slots A1-A20
  for (let i = 1; i <= 20; i++) {
    await prisma.parkingSlot.upsert({
      where: {
        slotNumber: `A${i}`,
      },
      update: {},
      create: {
        slotNumber: `A${i}`,
        floor: 1,
      },
    });
  }

  // Pricing Rules
  const pricing = [
    { vehicleType: "BIKE", pricePerHour: 20 },
    { vehicleType: "CAR", pricePerHour: 30 },
    { vehicleType: "SUV", pricePerHour: 50 },
    { vehicleType: "TRUCK", pricePerHour: 80 },
  ];

  for (const item of pricing) {
    await prisma.pricingRule.upsert({
      where: {
        vehicleType: item.vehicleType,
      },
      update: {},
      create: item,
    });
  }

  console.log("✅ Database Seeded Successfully");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });