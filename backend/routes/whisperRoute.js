import express from "express";
import multer from "multer";
import { transcribeAudio } from "../controllers/whisperController.js";

const router = express.Router();

const upload = multer({
  dest: "audio/",
});

router.post(
  "/transcribe",
  upload.single("file"),
  transcribeAudio
);

export default router;