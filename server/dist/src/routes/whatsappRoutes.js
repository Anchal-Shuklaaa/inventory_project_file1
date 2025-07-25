"use strict";
// // // src/routes/whatsappRoutes.ts
// // import express from "express";
// // import { sendWhatsAppMessage } from "../controllers/whatsappController";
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
// // const router = express.Router();
// // router.post("/send", sendWhatsAppMessage);
// // export default router;
// import express from "express";
// import { sendWhatsAppMessage } from "../controllers/whatsappController";
// const router = express.Router();
// // ✅ Correct usage: define the route and attach the controller
// router.post("/send", sendWhatsAppMessage);
// export default router;
const express_1 = __importDefault(require("express"));
const whatsappController_1 = require("../controllers/whatsappController");
const router = express_1.default.Router();
// ✅ Add explicit function signature to match Express.Router expectations
router.post("/send", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    yield (0, whatsappController_1.sendWhatsAppMessage)(req, res);
}));
exports.default = router;
