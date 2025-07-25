import express, { Request, Response, Router } from "express";
import { sendWhatsAppMessage } from "../controllers/whatsappController";

const router: Router = express.Router();

router.post("/send", async (req: Request, res: Response) => {
  await sendWhatsAppMessage(req, res);
});

export default router;
