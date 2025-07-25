"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardMetrics = void 0;
const client_1 = require("@prisma/client");
const date_fns_1 = require("date-fns");
const prisma = new client_1.PrismaClient();
const getDashboardMetrics = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // POPULAR PRODUCTS
        const popularProducts = yield prisma.products.findMany({
            take: 15,
            orderBy: {
                stockQuantity: "desc",
            },
        });
        // SALES SUMMARY (last 7 days)
        const recentSales = yield prisma.sales.findMany({
            where: {
                date: {
                    gte: (0, date_fns_1.subDays)(new Date(), 7),
                },
            },
            orderBy: {
                date: "asc",
            },
        });
        const groupedSales = {};
        recentSales.forEach((sale) => {
            const dateKey = sale.date.toISOString().split("T")[0];
            groupedSales[dateKey] = (groupedSales[dateKey] || 0) + Number(sale.totalAmount);
        });
        const salesSummary = Object.entries(groupedSales).map(([date, totalValue], index, arr) => {
            const prev = index > 0 ? arr[index - 1][1] : totalValue;
            const changePercentage = prev === 0 ? 0 : ((totalValue - prev) / prev) * 100;
            return {
                date,
                totalValue,
                changePercentage: parseFloat(changePercentage.toFixed(2)),
            };
        });
        // PURCHASE SUMMARY (last 7 days)
        const recentPurchases = yield prisma.purchases.findMany({
            where: {
                date: {
                    gte: (0, date_fns_1.subDays)(new Date(), 7),
                },
            },
            orderBy: {
                date: "asc",
            },
        });
        const groupedPurchases = {};
        recentPurchases.forEach((purchase) => {
            const dateKey = purchase.date.toISOString().split("T")[0];
            groupedPurchases[dateKey] =
                (groupedPurchases[dateKey] || 0) + Number(purchase.totalCost);
        });
        const purchaseSummary = Object.entries(groupedPurchases).map(([date, totalPurchased], index, arr) => {
            const prev = index > 0 ? arr[index - 1][1] : totalPurchased;
            const changePercentage = prev === 0 ? 0 : ((totalPurchased - prev) / prev) * 100;
            return {
                date,
                totalPurchased,
                changePercentage: parseFloat(changePercentage.toFixed(2)),
            };
        });
        // EXPENSE SUMMARY
        const expenseSummary = yield prisma.expenseSummary.findMany({
            take: 5,
            orderBy: {
                date: "desc",
            },
        });
        // EXPENSE BY CATEGORY
        const expenseByCategorySummaryRaw = yield prisma.expenseByCategory.findMany({
            take: 5,
            orderBy: {
                date: "desc",
            },
        });
        const expenseByCategorySummary = expenseByCategorySummaryRaw.map((item) => (Object.assign(Object.assign({}, item), { amount: item.amount.toString() })));
        // ✅ Log purchase summary for debugging
        console.log("Purchase Summary to FE:", purchaseSummary);
        res.json({
            popularProducts,
            salesSummary,
            purchaseSummary,
            expenseSummary,
            expenseByCategorySummary,
        });
    }
    catch (error) {
        console.error("Dashboard error:", error);
        res.status(500).json({ message: "Error retrieving dashboard metrics" });
    }
});
exports.getDashboardMetrics = getDashboardMetrics;
