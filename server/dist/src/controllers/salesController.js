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
exports.getSalesSummaryByProduct = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getSalesSummaryByProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const sales = yield prisma.sales.findMany({
            include: {
                product: true,
            },
            orderBy: {
                date: "desc",
            },
        });
        const formatted = sales.map((sale) => ({
            saleId: sale.saleId,
            productId: sale.productId,
            productName: sale.product.name,
            quantity: sale.quantity,
            unitPrice: sale.unitPrice,
            totalAmount: sale.totalAmount,
            date: sale.date,
            price: sale.unitPrice,
        }));
        res.status(200).json(formatted);
    }
    catch (error) {
        console.error("Sales fetch error:", error);
        res.status(500).json({ message: "Error fetching sales summary" });
    }
});
exports.getSalesSummaryByProduct = getSalesSummaryByProduct;
