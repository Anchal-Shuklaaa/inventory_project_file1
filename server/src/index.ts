
import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

/* ROUTE IMPORTS */
import dashboardRoutes from "./routes/dashboardRoutes";
import productRoutes from "./routes/productRoutes";
import userRoutes from "./routes/userRoutes";
import expenseRoutes from "./routes/expenseRoutes";
import authRoutes from "./routes/authRoutes"; // Authentication routes
import whatsappRoutes from "./routes/whatsappRoutes";

import categoryRoutes from "./routes/categoryRoutes";

import orderRoutes from "./routes/orderRoutes";

import salesRoutes from "./routes/salesRoutes";

/* CONFIGURATION */
dotenv.config();

const app = express();

/* MIDDLEWARE */
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("common"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

/* ROUTES */
app.use("/dashboard", dashboardRoutes);     // http://localhost:8000/dashboard
app.use("/products", productRoutes);        // http://localhost:8000/products
app.use("/users", userRoutes);              // http://localhost:8000/users
app.use("/expenses", expenseRoutes);        // http://localhost:8000/expenses
app.use("/auth", authRoutes);               // http://localhost:8000/auth

// ---------------------------
app.use("/categories", categoryRoutes);  // http://localhost:8000/categories

app.use("/sales", salesRoutes);

app.use("/api/whatsapp", whatsappRoutes);

app.use("/order", orderRoutes);

/* SERVER */
const port = Number(process.env.PORT) || 8000;
app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});

