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
const client_1 = require("@prisma/client");
const uuid_1 = require("uuid");
const date_fns_1 = require("date-fns");
const prisma = new client_1.PrismaClient();
function seedCategories() {
    return __awaiter(this, void 0, void 0, function* () {
        const categories = [
            { name: "Shoes" },
            { name: "Clothing" },
            { name: "Accessories" },
        ];
        yield prisma.category.deleteMany();
        const createdCategories = yield Promise.all(categories.map((category) => prisma.category.create({
            data: {
                id: (0, uuid_1.v4)(),
                name: category.name,
            },
        })));
        console.log("Seeded Categories");
        return createdCategories;
    });
}
function seedProducts(categories) {
    return __awaiter(this, void 0, void 0, function* () {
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
        yield prisma.products.deleteMany();
        for (const product of sampleProducts) {
            const category = categories.find((c) => c.name === product.categoryName);
            if (!category)
                continue;
            yield prisma.products.create({
                data: {
                    productId: (0, uuid_1.v4)(),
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
    });
}
function seedPurchases() {
    return __awaiter(this, void 0, void 0, function* () {
        const products = yield prisma.products.findMany();
        if (!products.length) {
            console.log("No products found, skipping purchases.");
            return;
        }
        yield prisma.purchases.deleteMany();
        for (let i = 0; i < 7; i++) {
            const product = products[i % products.length];
            const quantity = Math.floor(Math.random() * 10) + 1;
            const unitCost = Math.floor(Math.random() * 100) + 50;
            const totalCost = quantity * unitCost;
            yield prisma.purchases.create({
                data: {
                    purchaseId: (0, uuid_1.v4)(),
                    productId: product.productId,
                    quantity,
                    unitCost,
                    totalCost,
                    date: (0, date_fns_1.subDays)(new Date(), i),
                },
            });
        }
        console.log("Seeded Purchases");
    });
}
function seedSales() {
    return __awaiter(this, void 0, void 0, function* () {
        const products = yield prisma.products.findMany();
        if (!products.length)
            return;
        yield prisma.sales.deleteMany();
        for (let i = 0; i < 7; i++) {
            const product = products[i % products.length];
            const quantity = Math.floor(Math.random() * 5) + 1;
            const unitPrice = product.price;
            const totalAmount = unitPrice * quantity;
            yield prisma.sales.create({
                data: {
                    saleId: (0, uuid_1.v4)(),
                    productId: product.productId,
                    quantity,
                    unitPrice,
                    totalAmount,
                    date: (0, date_fns_1.subDays)(new Date(), i),
                },
            });
        }
        console.log("Seeded Sales");
    });
}
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        const categories = yield seedCategories();
        yield seedProducts(categories);
        yield seedPurchases();
        yield seedSales();
    });
}
main()
    .catch((err) => {
    console.error("Seeding error:", err);
})
    .finally(() => __awaiter(void 0, void 0, void 0, function* () {
    yield prisma.$disconnect();
}));
