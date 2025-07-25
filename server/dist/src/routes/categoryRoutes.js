"use strict";
// import express from "express";
// import { getCategories } from "../controllers/categoryController";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// const router = express.Router();
// router.get("/", getCategories); // GET /categories
// export default router;
// import express, { Request, Response } from "express";
// import { getAllCategories, createCategory } from "../controllers/categoryController";
// const router = express.Router();
// // Fix: Use (req: Request, res: Response) => void pattern explicitly
// router.get("/", (req: Request, res: Response) => {
//   getAllCategories(req, res);
// });
// router.post("/", (req: Request, res: Response) => {
//   createCategory(req, res);
// });
// export default router;
const express_1 = __importDefault(require("express"));
const categoryController_1 = require("../controllers/categoryController");
const router = express_1.default.Router();
router.get("/", (req, res) => {
    (0, categoryController_1.getAllCategories)(req, res);
});
router.post("/", (req, res) => {
    (0, categoryController_1.createCategory)(req, res);
});
router.delete("/:id", (req, res) => {
    (0, categoryController_1.deleteCategory)(req, res);
});
exports.default = router;
