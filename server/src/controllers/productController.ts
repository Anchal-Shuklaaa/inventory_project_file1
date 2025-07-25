import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/// GET /products
export const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const search = req.query.search?.toString();
    const products = await prisma.products.findMany({
      where: {
        name: {
          contains: search,
          mode: "insensitive",
        },
      },
      include: {
        category: true, 
      },
    });

    res.json(products);
  } catch (error) {
    console.error("Error retrieving products:", error);
    res.status(500).json({ message: "Error retrieving products" });
  }
};

// POST /products
export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      productId,
      name,
      price,
      stockQuantity,
      imageUrl,
      categoryId, 
    } = req.body;

    const product = await prisma.products.create({
      data: {
        productId,
        name,
        price,
        stockQuantity,
        imageUrl,
        categoryId,
      },
      include: {
        category: true, 
      },
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ message: "Error creating product" });
  }
};

// DELETE a product by ID
export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { productId } = req.params;

    const existing = await prisma.products.findUnique({
      where: { productId },
    });

    if (!existing) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    await prisma.products.delete({
      where: { productId },
    });

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Error deleting product" });
  }
};

// UPDATE product stock
export const updateProductStock = async (req: Request, res: Response): Promise<void> => {
  try {
    const { productId } = req.params;
    const { stockQuantity } = req.body;

    const existing = await prisma.products.findUnique({
      where: { productId },
    });

    if (!existing) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    const updated = await prisma.products.update({
      where: { productId },
      data: {
        stockQuantity,
      },
    });

    res.status(200).json(updated);
  } catch (error) {
    console.error("Error updating stock:", error);
    res.status(500).json({ message: "Failed to update stock" });
  }
};
