import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { askDoubt, getUsage, handleGenerateNotes, handleGenerateQuestions, handleGenerateSummarize } from "../controllers/ai.controllers.js";
import { aiRateLimit } from "../middleware/aiRateLimit.js";
import { verifyEmail } from "../middleware/verifyEmail.js";
import {validateDoubt} from "../middleware/validateDoubt.js"
import { checkDoubtQuota} from "../middleware/checkDoubtQuota.js"
import upload from "../config/multer.js"

const router = express.Router();

router.post("/generate-questions", verifyToken, aiRateLimit, handleGenerateQuestions);
router.post("/generate-notes", verifyToken, aiRateLimit, handleGenerateNotes);
router.post("/summarize", verifyToken, upload.single("page"), handleGenerateSummarize);
router.get("/doubts/usage", verifyToken, getUsage);
router.post("/doubts", verifyToken, validateDoubt, checkDoubtQuota, askDoubt);

export default router;