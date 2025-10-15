// pages/api/products/index.ts
import type { NextApiRequest, NextApiResponse } from "next";
import prisma from "../../../lib/prisma";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    if (req.method === "GET") {
      const products = await prisma.products.findMany({
        orderBy: { id: "asc" },
      });
      return res.status(200).json(products);
    }

    if (req.method === "POST") {
      const body = req.body;
      // minimal validation
      const created = await prisma.products.create({
        data: {
          title: body.title,
          description: body.description ?? "",
          price: body.price ?? 0,
          discountPercentage: body.discountPercentage ?? 0,
          rating: body.rating ?? 0,
          stock: body.stock ?? 0,
          brand: body.brand ?? "",
          category: body.category ?? "",
          thumbnail: body.thumbnail ?? "",
          images: body.images ?? [],
        },
      });
      return res.status(201).json(created);
    }

    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
}
