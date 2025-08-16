//database
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
console.log("Prisma Client initialized",prisma);

export default prisma;