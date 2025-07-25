import { Request, Response } from "express";
import axios from "axios";

export const sendWhatsAppMessage = async (req: Request, res: Response) => {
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
  console.log("Token:", token?.slice(0, 20) + "...");

  try {
    const response = await axios.post(url, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    console.log("Message sent:", response.data);
    res.status(200).json({ success: true, message: "Message sent successfully." });
  } catch (error: any) {
    console.error(" WhatsApp message sending failed:");
    console.error("Response Error:", error.response?.data || error.message);
    res.status(500).json({ success: false, error: "Message failed to send." });
  }
};
