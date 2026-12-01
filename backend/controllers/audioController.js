import ffmpeg from "fluent-ffmpeg";
import path from "path";
import fs from "fs";

ffmpeg.setFfmpegPath("A:/ffmpeg/bin/ffmpeg.exe");
ffmpeg.setFfprobePath("A:/ffmpeg/bin/ffprobe.exe");

export const extractAudioFile = (inputVideo) => {
  return new Promise((resolve, reject) => {
    const audioFolder = path.join(process.cwd(), "audio");

    // Make sure audio folder exists
    if (!fs.existsSync(audioFolder)) {
      fs.mkdirSync(audioFolder, { recursive: true });
    }

    const fileName = `${Date.now()}.mp3`;

    const outputAudio = path.join(
      audioFolder,
      fileName
    );

    ffmpeg(inputVideo)
      .noVideo()
      .audioCodec("libmp3lame")
      .save(outputAudio)

      .on("end", () => {
        console.log("Audio extraction completed:", outputAudio);

        resolve(outputAudio);
      })

      .on("error", (err) => {
        console.error("========== FFmpeg Error ==========");
        console.error(err);
        console.error("=================================");

        reject(err);
      });
  });
};


// Keep your old API working
export const extractAudio = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No video uploaded",
      });
    }

    const outputAudio = await extractAudioFile(req.file.path);

    res.status(200).json({
      success: true,
      message: "Audio extracted successfully",
      audio: outputAudio,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};