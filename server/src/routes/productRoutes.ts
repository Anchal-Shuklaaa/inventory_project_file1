import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProductStock, 
} from "../controllers/productController";

const router = Router();

router.get("/", getProducts);
router.post("/", createProduct);
router.patch("/:productId", updateProductStock); 
router.delete("/:productId", deleteProduct);

export default router;
