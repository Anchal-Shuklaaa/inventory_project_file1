
import express, { Request, Response } from "express";
import {
  getAllCategories,
  createCategory,
  deleteCategory,
} from "../controllers/categoryController";

const router = express.Router();

router.get("/", (req: Request, res: Response) => {
  getAllCategories(req, res);
});

router.post("/", (req: Request, res: Response) => {
  createCategory(req, res);
});

router.delete("/:id", (req: Request, res: Response) => {
  deleteCategory(req, res);
});

export default router;

