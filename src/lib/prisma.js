const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const { Pool } = require("pg");

// Ambil URL dari .env
const connectionString = process.env.DATABASE_URL;

// Buat pool PostgreSQL
const pool = new Pool({
    connectionString,
});

// Buat adapter Prisma
const adapter = new PrismaPg(pool);

// Buat Prisma Client
const prisma = new PrismaClient({
    adapter,
});

module.exports = prisma;
