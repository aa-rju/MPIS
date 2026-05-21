/**
 * prisma/seed.js
 * Run: node prisma/seed.js
 *
 * Seeds:
 * 1. Admin user (password: Admin@123)
 * 2. 7 SheetDefinitions — one per operational module (no diesel)
 */
require("dotenv").config();
const { PrismaClient } = require("../generated/prisma");
const { PrismaPg } = require("@prisma/adapter-pg");
const bcrypt = require("bcrypt");

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const SHEETS = [
  { name: "Inventory",       moduleKey: "inventory",     description: "Spare parts and materials stock management" },
  { name: "Rate Table",      moduleKey: "rate_table",    description: "Internal and external product pricing with VAT" },
  { name: "Assets",          moduleKey: "assets",        description: "Trucks, machines, and vehicles registry" },
  { name: "Maintenance Log", moduleKey: "maintenance",   description: "Daily asset repair and service records" },
  { name: "Plant Report",    moduleKey: "plant_report",  description: "Daily plant operation and downtime log" },
  { name: "Raw Material",    moduleKey: "raw_material",  description: "Incoming stone, sand and gitti delivery records" },
  { name: "Order List",      moduleKey: "orders",        description: "Customer purchase orders and delivery tracking" },
];

async function main() {
  console.log("Seeding database...\n");

  // 1. Admin user
  const passwordHash = await bcrypt.hash("Admin@123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@company.com" },
    update: {},
    create: { name: "System Admin", email: "admin@company.com", passwordHash, role: "ADMIN" },
  });
  console.log(`✓ Admin: ${admin.email}  (password: Admin@123)`);

  // 2. Sheet definitions — upsert so re-running seed is safe
  for (const sheet of SHEETS) {
    const s = await prisma.sheetDefinition.upsert({
      where: { moduleKey: sheet.moduleKey },
      update: { name: sheet.name, description: sheet.description, isActive: true },
      create: sheet,
    });
    console.log(`✓ Sheet: ${s.name}  (id: ${s.id})`);
  }

  console.log("\nSeed complete.");
}

main()
  .catch((err) => { console.error("Seed failed:", err); process.exit(1); })
  .finally(() => prisma.$disconnect());