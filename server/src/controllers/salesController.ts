
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getSalesSummaryByProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const sales = await prisma.sales.findMany({
      include: {
        product: true, 
      },
      orderBy: {
        date: "desc", 
      },
    });

    
    const formatted = sales.map((sale) => ({
  saleId: sale.saleId,
  productId: sale.productId,
  productName: sale.product.name,
  quantity: sale.quantity,
  unitPrice: sale.unitPrice,
  totalAmount: sale.totalAmount,
  date: sale.date, 
  price: sale.unitPrice, 
}));


    res.status(200).json(formatted);
  } catch (error) {
    console.error("Sales fetch error:", error);
    res.status(500).json({ message: "Error fetching sales summary" });
  }
};
