import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import fs from "fs";

const elevenlabs = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY,
});

export const createVoiceClone = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No voice sample uploaded",
      });
    }

    console.log("Voice sample:", req.file.path);

    // Read the audio file
    const audioFile = fs.createReadStream(req.file.path);

    // Create the voice clone
    const voice = await elevenlabs.voices.ivc.create({
      name: "My AI Voice",
      files: [audioFile],
    });

    console.log("Voice created:", voice.voiceId);

    res.json({
      success: true,
      message: "Voice clone created successfully",
      voiceId: voice.voiceId,
    });

  } catch (error) {
    console.error("========== VOICE CLONE ERROR ==========");
    console.error(error);
    console.error("======================================");

    res.status(500).json({
      success: false,
      message: "Voice cloning failed",
      error: error.message,
    });
  }
};