"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
/* ROUTE IMPORTS */
const dashboardRoutes_1 = __importDefault(require("./routes/dashboardRoutes"));
const productRoutes_1 = __importDefault(require("./routes/productRoutes"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const expenseRoutes_1 = __importDefault(require("./routes/expenseRoutes"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes")); // Authentication routes
//-----------------------------
const whatsappRoutes_1 = __importDefault(require("./routes/whatsappRoutes"));
const categoryRoutes_1 = __importDefault(require("./routes/categoryRoutes"));
const orderRoutes_1 = __importDefault(require("./routes/orderRoutes"));
const salesRoutes_1 = __importDefault(require("./routes/salesRoutes"));
/* CONFIGURATION */
dotenv_1.default.config();
const app = (0, express_1.default)();
/* MIDDLEWARE */
app.use(express_1.default.json());
app.use((0, helmet_1.default)());
app.use(helmet_1.default.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use((0, morgan_1.default)("common"));
app.use(body_parser_1.default.json());
app.use(body_parser_1.default.urlencoded({ extended: false }));
// ✅ CORRECT CORS SETUP to allow frontend at localhost:3000
app.use((0, cors_1.default)({
    origin: 'http://localhost:3000',
    credentials: true
}));
/* ROUTES */
app.use("/dashboard", dashboardRoutes_1.default); // http://localhost:8000/dashboard
app.use("/products", productRoutes_1.default); // http://localhost:8000/products
app.use("/users", userRoutes_1.default); // http://localhost:8000/users
app.use("/expenses", expenseRoutes_1.default); // http://localhost:8000/expenses
app.use("/auth", authRoutes_1.default); // http://localhost:8000/auth
// ---------------------------
app.use("/categories", categoryRoutes_1.default); // http://localhost:8000/categories
app.use("/sales", salesRoutes_1.default);
//------------------------------------------
app.use("/api/whatsapp", whatsappRoutes_1.default);
app.use("/order", orderRoutes_1.default);
/* SERVER */
const port = Number(process.env.PORT) || 8000;
app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on port ${port}`);
});
// https://developers.facebook.com/apps/1075550554119286/whatsapp-business/wa-dev-console/?business_id=1456903412161790
