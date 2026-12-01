import axios from "axios";
import FormData from "form-data";
import fs from "fs";

export const transcribeAudio = async (req, res) => {
  try {
    // Check if audio was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No audio file uploaded",
      });
    }

    // Create form data
    const formData = new FormData();

    formData.append(
      "file",
      fs.createReadStream(req.file.path)
    );

    // Send audio to Python Whisper service
    const response = await axios.post(
      "http://127.0.0.1:8000/transcribe",
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    // Send transcript back to Postman/frontend
    res.json({
      success: true,
      transcript: response.data.transcript,
    });

  } catch (error) {
    console.error(
      "Whisper Error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      message: "Whisper transcription failed",
    });
  }
};