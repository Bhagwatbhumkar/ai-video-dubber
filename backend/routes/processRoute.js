import express from "express";
import multer from "multer";

import { processVideo } from "../controllers/processController.js";

const router = express.Router();

const upload = multer({
  dest: "uploads/",
});

router.post(
  "/process-video",
  upload.single("video"),
  processVideo
);

export default router;