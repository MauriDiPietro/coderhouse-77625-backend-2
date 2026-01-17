import { Router } from "express";
import { sendEmail, sendEmailHbs } from "../controllers/email.controller.js";

const router = Router();

router.post("/gmail", sendEmail);
router.post("/gmail-hbs", sendEmailHbs);


export default router;
