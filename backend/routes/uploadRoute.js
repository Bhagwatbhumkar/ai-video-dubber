import express from "express";
import multer from "multer";
import { uploadVideo } from "../controllers/uploadController.js";

const router = express.Router();

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({ storage });

router.post("/upload", upload.single("video"), uploadVideo);

export default router;
