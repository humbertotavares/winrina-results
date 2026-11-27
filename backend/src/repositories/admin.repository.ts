import { prisma } from "../config/prisma.js";

export function findAdminByEmail(email: string) {
  return prisma.admin.findUnique({
    where: {
      email,
    },
  });
}
