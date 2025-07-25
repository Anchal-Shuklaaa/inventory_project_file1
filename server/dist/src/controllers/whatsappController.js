"use strict";
// // src/controllers/whatsappController.ts
// import axios from "axios";
// import { Request, Response } from "express";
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
exports.sendWhatsAppMessage = void 0;
const axios_1 = __importDefault(require("axios"));
const sendWhatsAppMessage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const { to, message } = req.body;
    const token = process.env.WHATSAPP_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const url = `https://graph.facebook.com/v19.0/${phoneNumberId}/messages`;
    const data = {
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: {
            body: message,
        },
    };
    console.log("Sending WhatsApp message...");
    console.log("To:", to);
    console.log("Message:", message);
    console.log("Token:", (token === null || token === void 0 ? void 0 : token.slice(0, 20)) + "...");
    try {
        const response = yield axios_1.default.post(url, data, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });
        console.log("Message sent:", response.data);
        res.status(200).json({ success: true, message: "Message sent successfully." });
    }
    catch (error) {
        console.error(" WhatsApp message sending failed:");
        console.error("Response Error:", ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error.message);
        res.status(500).json({ success: false, error: "Message failed to send." });
    }
});
exports.sendWhatsAppMessage = sendWhatsAppMessage;
