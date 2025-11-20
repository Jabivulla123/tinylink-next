import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { original } = req.body;

  if (!original) {
    return res.status(400).json({ error: "Original URL required" });
  }

  // Generate random short code
  const code = Math.random().toString(36).substring(2, 8);

  try {
    const link = await prisma.link.create({
      data: {
        code,
        original,
      },
    });

    res.status(200).json(link);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
}
