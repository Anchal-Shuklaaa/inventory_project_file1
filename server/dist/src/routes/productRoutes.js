"use strict";
// import { Router } from "express";
// import { createProduct, deleteProduct, getProducts } from "../controllers/productController";
Object.defineProperty(exports, "__esModule", { value: true });
// const router = Router();
// router.get("/", getProducts);
// router.post("/", createProduct);
// router.delete("/:productId", deleteProduct); // ✅ DELETE route
// export default router;
const express_1 = require("express");
const productController_1 = require("../controllers/productController");
const router = (0, express_1.Router)();
router.get("/", productController_1.getProducts);
router.post("/", productController_1.createProduct);
router.patch("/:productId", productController_1.updateProductStock); // ✅ PATCH route for stock update
router.delete("/:productId", productController_1.deleteProduct);
exports.default = router;
