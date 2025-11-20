import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  try {
    const links = await prisma.link.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.status(200).json(links);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch links" });
  }
}
