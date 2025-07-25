
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { v4 as uuidv4 } from "uuid";

const prisma = new PrismaClient();

export const placeOrder = async (req: Request, res: Response) => {
  const { items } = req.body;

  try {
    const timestamp = new Date();

    const salesToCreate = items.map((item: any) => ({
      saleId: uuidv4(),
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.price,
      totalAmount: item.price * item.quantity,
      date: timestamp, // ✅ must be `date`, not `timestamp`
    }));

    // 1️⃣ Save Sales
    await prisma.sales.createMany({ data: salesToCreate });

    // 2️⃣ Decrease stock for each product
    for (const item of items) {
      await prisma.products.update({
        where: { productId: item.productId },
        data: {
          stockQuantity: {
            decrement: item.quantity,
          },
        },
      });
    }

    // 3️⃣ Total sale amount
    const totalSaleAmount = salesToCreate.reduce(
      (acc: number, curr: { totalAmount: number }) => acc + curr.totalAmount,
      0
    );

    // 4️⃣ Ensure today's ExpenseSummary exists
    const today = new Date().toISOString().split("T")[0];
    const todayDate = new Date(today);

    let summary = await prisma.expenseSummary.findFirst({
      where: { date: todayDate },
    });

    if (!summary) {
      summary = await prisma.expenseSummary.create({
        data: {
          expenseSummaryId: uuidv4(),
          totalExpenses: 0,
          date: todayDate,
        },
      });
    }

    // 5️⃣ Save "Sales" record in ExpenseByCategory
    await prisma.expenseByCategory.create({
      data: {
        expenseByCategoryId: uuidv4(),
        expenseSummaryId: summary.expenseSummaryId,
        category: "Sales",
        amount: BigInt(totalSaleAmount.toFixed(0)), // ✅ .toFixed(0) for safe conversion
        date: timestamp,
      },
    });

    res.status(200).json({ message: "Order placed and stock updated successfully." });
  } catch (error) {
    console.error("Error placing order:", error);
    res.status(500).json({ message: "Failed to place order", error });
  }
};
