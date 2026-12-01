import "dotenv/config";
import express from "express";
import cors from "cors";
import whisperRoute from "./routes/whisperRoute.js";
import processRoute from "./routes/processRoute.js";
import voiceRoute from "./routes/voiceRoute.js";

import uploadRoute from "./routes/uploadRoute.js";
import audioRoute from "./routes/audioRoute.js";


const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", whisperRoute);
app.use("/api", processRoute);
app.use("/api", voiceRoute);

app.use("/api", uploadRoute);
app.use("/api", audioRoute);


app.get("/", (req, res) => {
  res.send("AI Video Dubber Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});