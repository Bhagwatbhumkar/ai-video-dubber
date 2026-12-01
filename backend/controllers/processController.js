import axios from "axios";
import FormData from "form-data";
import fs from "fs";

import { extractAudioFile } from "./audioController.js";

export const processVideo = async (req, res) => {
  try {
    // 1. Check video
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No video uploaded",
      });
    }

    // 2. Check selected language
    const targetLanguage = req.body.targetLanguage;

    if (!targetLanguage) {
      return res.status(400).json({
        success: false,
        message: "Target language is required",
      });
    }

    console.log("Video received:", req.file.path);
    console.log("Target language:", targetLanguage);

    // 3. Extract audio from video
    const audioPath = await extractAudioFile(req.file.path);

    console.log("Audio extracted:", audioPath);

    // 4. Send audio to Whisper
    const formData = new FormData();

    formData.append(
      "file",
      fs.createReadStream(audioPath)
    );

    const whisperResponse = await axios.post(
      "http://127.0.0.1:8000/transcribe",
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    // 5. Get original transcript
    const transcript = whisperResponse.data.transcript;

    console.log("Original transcript:", transcript);

    // 6. Send transcript to translation service
    const translationResponse = await axios.post(
      "http://127.0.0.1:8000/translate",
      null,
      {
        params: {
          text: transcript,
          target_language: targetLanguage,
        },
      }
    );

    // 7. Get translated text
    const translatedText =
      translationResponse.data.translated_text;

    console.log("Translated text:", translatedText);

    // 8. Send everything back
    res.json({
      success: true,
      message: "Video processed successfully",
      video: req.file.path,
      audio: audioPath,
      transcript: transcript,
      translatedText: translatedText,
      targetLanguage: targetLanguage,
    });

  } catch (error) {
    console.error(
      "========== PROCESS ERROR =========="
    );

    console.error(
      error.response?.data || error.message
    );

    console.error(
      "==================================="
    );

    res.status(500).json({
      success: false,
      message: "Video processing failed",
      error: error.response?.data || error.message,
    });
  }
};