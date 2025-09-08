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
exports.deactivateBrand = exports.createBrand = exports.getBrands = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getBrands = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const category = (_a = req.query.category) === null || _a === void 0 ? void 0 : _a.toString();
    const whereCondition = {
        isActive: true,
    };
    if (category && category !== "all") {
        whereCondition.category = category;
    }
    const brands = yield prisma.brand.findMany({
        where: whereCondition,
    });
    res.json(brands);
});
exports.getBrands = getBrands;
const createBrand = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, category } = req.body;
    const brand = yield prisma.brand.create({
        data: { name, category },
    });
    res.status(201).json(brand);
});
exports.createBrand = createBrand;
const deactivateBrand = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    yield prisma.brand.update({
        where: { brandId: id },
        data: { isActive: false },
    });
    res.json({ message: "Brand deactivated" });
});
exports.deactivateBrand = deactivateBrand;
