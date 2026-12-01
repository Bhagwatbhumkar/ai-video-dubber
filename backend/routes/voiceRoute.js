import express from "express";
import multer from "multer";

import { createVoiceClone } from "../controllers/voiceController.js";

const router = express.Router();

const upload = multer({
  dest: "voice/",
});

router.post(
  "/create-voice",
  upload.single("voice"),
  createVoiceClone
);

export default router;