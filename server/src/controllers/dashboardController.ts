

import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { subDays } from "date-fns";

const prisma = new PrismaClient();

export const getDashboardMetrics = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // POPULAR PRODUCTS
    const popularProducts = await prisma.products.findMany({
      take: 15,
      orderBy: {
        stockQuantity: "desc",
      },
    });

    // SALES SUMMARY (last 7 days)
    const recentSales = await prisma.sales.findMany({
      where: {
        date: {
          gte: subDays(new Date(), 7),
        },
      },
      orderBy: {
        date: "asc",
      },
    });

    const groupedSales: Record<string, number> = {};
    recentSales.forEach((sale) => {
      const dateKey = sale.date.toISOString().split("T")[0];
      groupedSales[dateKey] = (groupedSales[dateKey] || 0) + Number(sale.totalAmount);
    });

    const salesSummary = Object.entries(groupedSales).map(
      ([date, totalValue], index, arr) => {
        const prev = index > 0 ? arr[index - 1][1] : totalValue;
        const changePercentage = prev === 0 ? 0 : ((totalValue - prev) / prev) * 100;
        return {
          date,
          totalValue,
          changePercentage: parseFloat(changePercentage.toFixed(2)),
        };
      }
    );

    // PURCHASE SUMMARY (last 7 days)
    const recentPurchases = await prisma.purchases.findMany({
      where: {
        date: {
          gte: subDays(new Date(), 7),
        },
      },
      orderBy: {
        date: "asc",
      },
    });

    const groupedPurchases: Record<string, number> = {};
    recentPurchases.forEach((purchase) => {
      const dateKey = purchase.date.toISOString().split("T")[0];
      groupedPurchases[dateKey] =
        (groupedPurchases[dateKey] || 0) + Number(purchase.totalCost);
    });

    const purchaseSummary = Object.entries(groupedPurchases).map(
      ([date, totalPurchased], index, arr) => {
        const prev = index > 0 ? arr[index - 1][1] : totalPurchased;
        const changePercentage =
          prev === 0 ? 0 : ((totalPurchased - prev) / prev) * 100;
        return {
          date,
          totalPurchased,
          changePercentage: parseFloat(changePercentage.toFixed(2)),
        };
      }
    );

    // EXPENSE SUMMARY
    const expenseSummary = await prisma.expenseSummary.findMany({
      take: 5,
      orderBy: {
        date: "desc",
      },
    });

    // EXPENSE BY CATEGORY
    const expenseByCategorySummaryRaw = await prisma.expenseByCategory.findMany({
      take: 5,
      orderBy: {
        date: "desc",
      },
    });

    const expenseByCategorySummary = expenseByCategorySummaryRaw.map((item) => ({
      ...item,
      amount: item.amount.toString(),
    }));

    // Log purchase summary for debugging
    console.log("Purchase Summary to FE:", purchaseSummary);

    res.json({
      popularProducts,
      salesSummary,
      purchaseSummary,
      expenseSummary,
      expenseByCategorySummary,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ message: "Error retrieving dashboard metrics" });
  }
};
