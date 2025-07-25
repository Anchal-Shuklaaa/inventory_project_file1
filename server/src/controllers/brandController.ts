import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getBrands = async (req: Request, res: Response) => {
  const category = req.query.category?.toString();

  const whereCondition: any = {
    isActive: true,
  };

  if (category && category !== "all") {
    whereCondition.category = category;
  }

  const brands = await prisma.brand.findMany({
    where: whereCondition,
  });

  res.json(brands);
};


export const createBrand = async (req: Request, res: Response) => {
  const { name, category } = req.body;
  const brand = await prisma.brand.create({
    data: { name, category },
  });
  res.status(201).json(brand);
};

export const deactivateBrand = async (req: Request, res: Response) => {
  const { id } = req.params;
  await prisma.brand.update({
    where: { brandId: id },
    data: { isActive: false },
  });
  res.json({ message: "Brand deactivated" });
};
