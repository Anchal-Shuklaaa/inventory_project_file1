"use strict";
// import express from 'express';
// import { signup, login } from '../controllers/authController'; // ✅ Clean named import
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// const router = express.Router();
// router.post('/signup', signup);
// router.post('/login', login);
// export default router;
const express_1 = __importDefault(require("express"));
const authController_1 = require("../controllers/authController");
// ✅ OTP-related handlers (imported cleanly)
const authController_2 = require("../controllers/authController");
const router = express_1.default.Router();
// 🔐 Auth routes
router.post('/signup', authController_1.signup);
router.post('/login', authController_1.login);
// 🔐 Forgot password flow
router.post('/forgot-password', authController_2.sendOtpHandler);
router.post('/verify-otp', authController_2.verifyOtpHandler);
router.post('/reset-password', authController_2.resetPasswordHandler);
exports.default = router;
