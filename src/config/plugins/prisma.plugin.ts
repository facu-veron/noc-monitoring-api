import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";


const connectionString = `${process.env.POSTGRES_URL}`;
const adapter = new PrismaPg({ connectionString });
export const prismaConfig =  new PrismaClient({ adapter });