"use strict";
// // src/controllers/orderController.ts
// import { Request, Response } from "express";
// import { PrismaClient } from "@prisma/client";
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
exports.placeOrder = void 0;
const client_1 = require("@prisma/client");
const uuid_1 = require("uuid");
const prisma = new client_1.PrismaClient();
const placeOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { items } = req.body;
    try {
        const timestamp = new Date();
        const salesToCreate = items.map((item) => ({
            saleId: (0, uuid_1.v4)(),
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.price,
            totalAmount: item.price * item.quantity,
            date: timestamp, // ✅ must be `date`, not `timestamp`
        }));
        // 1️⃣ Save Sales
        yield prisma.sales.createMany({ data: salesToCreate });
        // 2️⃣ Decrease stock for each product
        for (const item of items) {
            yield prisma.products.update({
                where: { productId: item.productId },
                data: {
                    stockQuantity: {
                        decrement: item.quantity,
                    },
                },
            });
        }
        // 3️⃣ Total sale amount
        const totalSaleAmount = salesToCreate.reduce((acc, curr) => acc + curr.totalAmount, 0);
        // 4️⃣ Ensure today's ExpenseSummary exists
        const today = new Date().toISOString().split("T")[0];
        const todayDate = new Date(today);
        let summary = yield prisma.expenseSummary.findFirst({
            where: { date: todayDate },
        });
        if (!summary) {
            summary = yield prisma.expenseSummary.create({
                data: {
                    expenseSummaryId: (0, uuid_1.v4)(),
                    totalExpenses: 0,
                    date: todayDate,
                },
            });
        }
        // 5️⃣ Save "Sales" record in ExpenseByCategory
        yield prisma.expenseByCategory.create({
            data: {
                expenseByCategoryId: (0, uuid_1.v4)(),
                expenseSummaryId: summary.expenseSummaryId,
                category: "Sales",
                amount: BigInt(totalSaleAmount.toFixed(0)), // ✅ .toFixed(0) for safe conversion
                date: timestamp,
            },
        });
        res.status(200).json({ message: "Order placed and stock updated successfully." });
    }
    catch (error) {
        console.error("Error placing order:", error);
        res.status(500).json({ message: "Failed to place order", error });
    }
});
exports.placeOrder = placeOrder;
