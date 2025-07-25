"use strict";
// import { Request, Response } from "express";
// import { PrismaClient } from "@prisma/client";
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
exports.getUsers = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield prisma.users.findMany(); // ✅ lowercase "users"
        res.json(users);
    }
    catch (error) {
        console.error("Error retrieving users", error);
        res.status(500).json({ message: "Error retrieving users" });
    }
});
exports.getUsers = getUsers;
// import { Request, Response } from "express";
// import { PrismaClient } from "@prisma/client";
// import bcrypt from "bcrypt";
// const prisma = new PrismaClient();
// // GET /users
// export const getUsers = async (_req: Request, res: Response): Promise<void> => {
//   try {
//     const users = await prisma.users.findMany({
//       select: {
//         userId: true,
//         name: true,
//         email: true,
//       },
//     });
//     res.status(200).json(users);
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     res.status(500).json({ message: "Error retrieving users" });
//   }
// };
// // POST /api/auth/signup
// export const signupUser = async (req: Request, res: Response): Promise<void> => {
//   const { name, email, password } = req.body;
//   try {
//     const existingUser = await prisma.users.findUnique({ where: { email } });
//     if (existingUser) {
//       res.status(400).json({ message: "Email already exists" });
//       return;
//     }
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const newUser = await prisma.users.create({
//       data: {
//         userId: crypto.randomUUID(), // Ensure Node 18+ or use `uuid` package
//         name,
//         email,
//         password: hashedPassword,
//       },
//     });
//     res.status(201).json({
//       message: "Signup successful",
//       user: {
//         userId: newUser.userId,
//         name: newUser.name,
//         email: newUser.email,
//       },
//     });
//   } catch (error) {
//     console.error("Signup error:", error);
//     res.status(500).json({ message: "Signup error" });
//   }
// };
// // POST /api/auth/login
// export const loginUser = async (req: Request, res: Response): Promise<void> => {
//   const { email, password } = req.body;
//   try {
//     const user = await prisma.users.findUnique({ where: { email } });
//     if (!user) {
//       res.status(404).json({ message: "User not found" });
//       return;
//     }
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       res.status(401).json({ message: "Invalid password" });
//       return;
//     }
//     res.status(200).json({
//       message: "Login successful",
//       user: {
//         userId: user.userId,
//         name: user.name,
//         email: user.email,
//       },
//     });
//   } catch (error) {
//     console.error("Login error:", error);
//     res.status(500).json({ message: "Login error" });
//   }
// };
