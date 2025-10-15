// pages/api/products/[id].ts
import type { NextApiRequest, NextApiResponse } from "next";
import prisma from "../../../lib/prisma";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;

  if (!id || Array.isArray(id))
    return res.status(400).json({ error: "Invalid id" });

  try {
    const pid = parseInt(id, 10);

    if (req.method === "GET") {
      const product = await prisma.products.findUnique({ where: { id: pid } });
      if (!product) return res.status(404).json({ error: "Not found" });
      return res.status(200).json(product);
    }

    if (req.method === "PUT") {
      const body = req.body;
      const updated = await prisma.products.update({
        where: { id: pid },
        data: {
          title: body.title,
          description: body.description,
          price: body.price,
          discountPercentage: body.discountPercentage,
          rating: body.rating,
          stock: body.stock,
          brand: body.brand,
          category: body.category,
          thumbnail: body.thumbnail,
          images: body.images,
        },
      });
      return res.status(200).json(updated);
    }

    if (req.method === "DELETE") {
      await prisma.products.delete({ where: { id: pid } });
      return res.status(204).end();
    }

    res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
}
