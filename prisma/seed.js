const { PrismaClient } = require("@prisma/client");
const data = require("../lib/seed-data.json");
const prisma = new PrismaClient();

async function main() {
  await prisma.products.deleteMany(); // opsional: bersihkan dulu
  for (const item of data) {
    await prisma.products.create({
      data: {
        id: item.id, // kalau mau pakai id dari json; hapus ini kalau mau autoinc
        title: item.title,
        description: item.description,
        price: Math.round(item.price), // pastikan integer
        discountPercentage: item.discountPercentage,
        rating: item.rating,
        stock: item.stock,
        brand: item.brand,
        category: item.category,
        thumbnail: item.thumbnail,
        images: item.images, // Prisma Json menerima array langsung
      },
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
