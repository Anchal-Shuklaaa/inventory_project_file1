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
// src/utils/sendOtp.ts
const SibApiV3Sdk = require('sib-api-v3-sdk');
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const apiKey = process.env.BREVO_API_KEY;
const senderEmail = process.env.BREVO_SENDER_EMAIL = 'anchalshuklaa12@gmail.com';
const sendOtp = (toEmail, otp) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log('BREVO KEY:', process.env.BREVO_API_KEY);
        const defaultClient = SibApiV3Sdk.ApiClient.instance;
        const apiKeyAuth = defaultClient.authentications['api-key'];
        apiKeyAuth.apiKey = apiKey;
        const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
        const sendSmtpEmail = {
            to: [{ email: toEmail }],
            sender: { email: senderEmail, name: 'Inventory Support' },
            subject: 'Your OTP for Password Reset',
            htmlContent: `<p>Your OTP is: <strong>${otp}</strong></p><p>Use this to reset your password. It expires in 10 minutes.</p>`,
        };
        yield apiInstance.sendTransacEmail(sendSmtpEmail);
    }
    catch (error) {
        console.error('Error sending OTP email:', error);
        throw new Error('Failed to send OTP');
    }
});
exports.default = sendOtp;
