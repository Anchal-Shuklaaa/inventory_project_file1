"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPasswordHandler = exports.verifyOtpHandler = exports.sendOtpHandler = exports.login = exports.signup = void 0;
const client_1 = require("@prisma/client");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
const sendOtp_1 = __importDefault(require("../utils/sendOtp")); // ✅ You must create this utility
dotenv_1.default.config();
const prisma = new client_1.PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';
// In-memory OTP store (for dev only)
const otpStore = new Map();
// -----------------------------
// Signup Controller
// -----------------------------
const signup = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, email, password } = req.body;
    try {
        const existingUser = yield prisma.users.findUnique({ where: { email } });
        if (existingUser) {
            res.status(400).json({ message: 'User already exists' });
            return;
        }
        const hashedPassword = yield bcrypt_1.default.hash(password, 10);
        const user = yield prisma.users.create({
            data: { name, email, password: hashedPassword },
        });
        const token = jsonwebtoken_1.default.sign({ userId: user.userId }, JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({
            token,
            user: {
                userId: user.userId,
                name: user.name,
                email: user.email,
            },
        });
    }
    catch (err) {
        res.status(500).json({ message: 'Signup failed', error: err });
    }
});
exports.signup = signup;
// -----------------------------
// Login Controller
// -----------------------------
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    try {
        const user = yield prisma.users.findUnique({ where: { email } });
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        const isValid = yield bcrypt_1.default.compare(password, user.password);
        if (!isValid) {
            res.status(401).json({ message: 'Invalid credentials' });
            return;
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.userId }, JWT_SECRET, { expiresIn: '7d' });
        res.status(200).json({
            token,
            user: {
                userId: user.userId,
                name: user.name,
                email: user.email,
            },
        });
    }
    catch (err) {
        res.status(500).json({ message: 'Login failed', error: err });
    }
});
exports.login = login;
// -----------------------------
// Send OTP for Forgot Password
// -----------------------------
const sendOtpHandler = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email } = req.body;
    try {
        const user = yield prisma.users.findUnique({ where: { email } });
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        otpStore.set(email, otp);
        yield (0, sendOtp_1.default)(email, otp);
        res.status(200).json({ message: 'OTP sent to email' });
    }
    catch (err) {
        res.status(500).json({ message: 'Failed to send OTP', error: err });
    }
});
exports.sendOtpHandler = sendOtpHandler;
// -----------------------------
// Verify OTP
// -----------------------------
const verifyOtpHandler = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, otp } = req.body;
    const storedOtp = otpStore.get(email);
    if (storedOtp === otp) {
        res.status(200).json({ message: 'OTP verified' });
    }
    else {
        res.status(400).json({ message: 'Invalid OTP' });
    }
});
exports.verifyOtpHandler = verifyOtpHandler;
// -----------------------------
// Reset Password After OTP
// -----------------------------
const resetPasswordHandler = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, newPassword } = req.body;
    try {
        const hashed = yield bcrypt_1.default.hash(newPassword, 10);
        yield prisma.users.update({
            where: { email },
            data: { password: hashed },
        });
        otpStore.delete(email);
        res.status(200).json({ message: 'Password updated successfully' });
    }
    catch (err) {
        res.status(500).json({ message: 'Error updating password', error: err });
    }
});
exports.resetPasswordHandler = resetPasswordHandler;
