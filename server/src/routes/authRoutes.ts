
import express from 'express';
import { signup, login } from '../controllers/authController';

import {
  sendOtpHandler,
  verifyOtpHandler,
  resetPasswordHandler,
} from '../controllers/authController';

const router = express.Router();

// Auth routes
router.post('/signup', signup);
router.post('/login', login);

// Forgot password flow
router.post('/forgot-password', sendOtpHandler);
router.post('/verify-otp', verifyOtpHandler);
router.post('/reset-password', resetPasswordHandler);

export default router;
