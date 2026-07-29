require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

console.log(process.env.DATABASE_URL);

const prisma = new PrismaClient();

async function main() {
  await prisma.$connect();
  console.log("✅ Connected");
  await prisma.$disconnect();
}

main().catch(console.error);
