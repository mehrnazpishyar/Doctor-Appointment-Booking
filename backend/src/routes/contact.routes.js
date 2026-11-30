import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { submitContactMessage } from "../controllers/contact.controller.js";

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Too many messages. Please try again later.",
  },
});

router.post("/", contactLimiter, submitContactMessage);

export default router;