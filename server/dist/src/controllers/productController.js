"use strict";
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
exports.updateProductStock = exports.deleteProduct = exports.createProduct = exports.getProducts = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
/// GET /products
const getProducts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const search = (_a = req.query.search) === null || _a === void 0 ? void 0 : _a.toString();
        const products = yield prisma.products.findMany({
            where: {
                name: {
                    contains: search,
                    mode: "insensitive",
                },
            },
            include: {
                category: true, // ✅ fix for category filter/display
            },
        });
        res.json(products);
    }
    catch (error) {
        console.error("Error retrieving products:", error);
        res.status(500).json({ message: "Error retrieving products" });
    }
});
exports.getProducts = getProducts;
// POST /products
const createProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { productId, name, price, stockQuantity, imageUrl, categoryId, // ✅ fix here
         } = req.body;
        const product = yield prisma.products.create({
            data: {
                productId,
                name,
                price,
                stockQuantity,
                imageUrl,
                categoryId,
            },
            include: {
                category: true, // ✅ include category after creation
            },
        });
        res.status(201).json(product);
    }
    catch (error) {
        console.error("Error creating product:", error);
        res.status(500).json({ message: "Error creating product" });
    }
});
exports.createProduct = createProduct;
// ❌ DELETE a product by ID
const deleteProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { productId } = req.params;
        const existing = yield prisma.products.findUnique({
            where: { productId },
        });
        if (!existing) {
            res.status(404).json({ message: "Product not found" });
            return;
        }
        yield prisma.products.delete({
            where: { productId },
        });
        res.status(200).json({ message: "Product deleted successfully" });
    }
    catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).json({ message: "Error deleting product" });
    }
});
exports.deleteProduct = deleteProduct;
// 🔄 UPDATE product stock
const updateProductStock = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { productId } = req.params;
        const { stockQuantity } = req.body;
        const existing = yield prisma.products.findUnique({
            where: { productId },
        });
        if (!existing) {
            res.status(404).json({ message: "Product not found" });
            return;
        }
        const updated = yield prisma.products.update({
            where: { productId },
            data: {
                stockQuantity,
            },
        });
        res.status(200).json(updated);
    }
    catch (error) {
        console.error("Error updating stock:", error);
        res.status(500).json({ message: "Failed to update stock" });
    }
});
exports.updateProductStock = updateProductStock;
