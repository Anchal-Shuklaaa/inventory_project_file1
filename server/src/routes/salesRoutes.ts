import { Router } from "express";
import { getSalesSummaryByProduct } from "../controllers/salesController";

const router = Router();
router.get("/", getSalesSummaryByProduct);

export default router;
