
import { PrismaClient } from "@prisma/client";
import { v4 as uuidv4 } from "uuid";
import { subDays } from "date-fns";

const prisma = new PrismaClient();

async function seedCategories() {
  const categories = [
    { name: "Shoes" },
    { name: "Clothing" },
    { name: "Accessories" },
  ];

  await prisma.category.deleteMany();

  const createdCategories = await Promise.all(
    categories.map((category) =>
      prisma.category.create({
        data: {
          id: uuidv4(),
          name: category.name,
        },
      })
    )
  );

  console.log("Seeded Categories");
  return createdCategories;
}

async function seedProducts(categories: { name: string; id: string }[]) {
  const sampleProducts = [
    {
      name: "Nike Running Shoes",
      price: 999,
      rating: 4.5,
      stockQuantity: 50,
      imageUrl: "/product1.png",
      categoryName: "Shoes",
    },
    {
      name: "Adidas T-Shirt",
      price: 799,
      rating: 4.0,
      stockQuantity: 100,
      imageUrl: "/product2.png",
      categoryName: "Clothing",
    },
    {
      name: "Puma Water Bottle",
      price: 90,
      rating: 3.5,
      stockQuantity: 200,
      imageUrl: "/product3.png",
      categoryName: "Accessories",
    },
  ];

  await prisma.products.deleteMany();

  for (const product of sampleProducts) {
    const category = categories.find((c) => c.name === product.categoryName);

    if (!category) continue;

    await prisma.products.create({
      data: {
        productId: uuidv4(),
        name: product.name,
        price: product.price,
        rating: product.rating,
        stockQuantity: product.stockQuantity,
        imageUrl: product.imageUrl,
        category: {
          connect: { id: category.id },
        },
      },
    });
  }

  console.log("Seeded Products");
}

async function seedPurchases() {
  const products = await prisma.products.findMany();

  if (!products.length) {
    console.log("No products found, skipping purchases.");
    return;
  }

  await prisma.purchases.deleteMany();

  for (let i = 0; i < 7; i++) {
    const product = products[i % products.length];
    const quantity = Math.floor(Math.random() * 10) + 1;
    const unitCost = Math.floor(Math.random() * 100) + 50;
    const totalCost = quantity * unitCost;

    await prisma.purchases.create({
      data: {
        purchaseId: uuidv4(),
        productId: product.productId,
        quantity,
        unitCost,
        totalCost,
        date: subDays(new Date(), i),
      },
    });
  }

  console.log("Seeded Purchases");
}

async function seedSales() {
  const products = await prisma.products.findMany();

  if (!products.length) return;

  await prisma.sales.deleteMany();

  for (let i = 0; i < 7; i++) {
    const product = products[i % products.length];
    const quantity = Math.floor(Math.random() * 5) + 1;
    const unitPrice = product.price;
    const totalAmount = unitPrice * quantity;

    await prisma.sales.create({
      data: {
        saleId: uuidv4(),
        productId: product.productId,
        quantity,
        unitPrice,
        totalAmount,
        date: subDays(new Date(), i),
      },
    });
  }

  console.log("Seeded Sales");
}

async function main() {
  const categories = await seedCategories();
  await seedProducts(categories);
  await seedPurchases();
  await seedSales();
}

main()
  .catch((err) => {
    console.error("Seeding error:", err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
