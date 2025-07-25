"use strict";
// // src/routes/salesRoutes.ts
// import { Router } from "express";
// import { getSalesSummaryByProduct } from "../controllers/salesController";
Object.defineProperty(exports, "__esModule", { value: true });
// const router = Router();
// router.get("/", getSalesSummaryByProduct);
// export default router;
// src/routes/salesRoutes.ts
const express_1 = require("express");
const salesController_1 = require("../controllers/salesController");
const router = (0, express_1.Router)();
router.get("/", salesController_1.getSalesSummaryByProduct);
exports.default = router;
