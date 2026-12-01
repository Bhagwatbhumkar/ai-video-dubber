import express from "express";
import multer from "multer";
import { extractAudio } from "../controllers/audioController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post(
  "/extract-audio",
  upload.single("video"),
  extractAudio
);

export default router;