import api from "../../services/api";
import { useRef, useState, useContext } from "react";
import { VideoContext } from "../../context/VideoContext";
import ProgressBar from "../ProgressBar/ProgressBar";

const UploadBox = () => {
  const {
  video,
  setVideo,
  progress,
  setProgress,
  loading,
  setLoading,
} = useContext(VideoContext);
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef();

  const handleFile = (file) => {
  if (!file) return;

  // Check if the file is a video
  if (!file.type.startsWith("video/")) {
    alert("Please upload a video file.");
    return;
  }

// Maximum file size: 5GB
if (file.size > 5 * 1024 * 1024 * 1024) {
  alert("Maximum file size is 5GB");
  return;
}

  // Allowed video formats
  const allowedFormats = [
    "video/mp4",
    "video/quicktime",    // MOV
    "video/x-msvideo",    // AVI
    "video/x-matroska",   // MKV
  ];

  const allowedTypes = [
  "video/mp4",
  "video/quicktime",
  "video/x-msvideo",
  "video/x-matroska",
];

if (!allowedTypes.includes(file.type)) {
  alert("Supported formats: MP4, MOV, AVI, MKV");
  return;
}
  setVideo(file);
};

  const handleFileChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);

    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const removeVideo = () => {
    setVideo(null);
    fileInputRef.current.value = "";
  };

  return (
    <div
      className={`border-2 rounded-2xl p-10 text-center transition-all ${
        dragActive
          ? "border-blue-500 bg-slate-700"
          : "border-dashed border-gray-500"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
    >
      {!video ? (
        <>
          <h2 className="text-5xl">📹</h2>

          <h2 className="text-2xl font-bold mt-4">
            Upload Your Video
          </h2>

          <p className="text-gray-400 mt-3">
            Drag & Drop your video here
          </p>

          <p className="text-gray-500 my-3">
            OR
          </p>

          <input
            type="file"
            hidden
            accept="video/*"
            ref={fileInputRef}
            onChange={handleFileChange}
          />

          <button
            onClick={() => fileInputRef.current.click()}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
          >
            Browse File
          </button>
        </>
      ) : (
        <>
          <video
            controls
            className="w-full rounded-xl"
            src={URL.createObjectURL(video)}
          />

          <h3 className="mt-5 text-lg font-semibold">
            {video.name}
          </h3>

          <button
            onClick={removeVideo}
            className="mt-5 bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg"
          >
            Remove Video
          </button>
        </>
      )}
    </div>
  );
};


const uploadVideo = async () => {

  if (!video) {
    alert("Please select a video.");
    return;
  }

  const formData = new FormData();

  formData.append("video", video);

  try {

    setLoading(true);

    const response = await api.post("/upload", formData, {

      onUploadProgress: (event) => {

        const percent = Math.round(
          (event.loaded * 100) / event.total
        );

        setProgress(percent);

      },

    });

    alert(response.data.message);

  } catch (error) {

    console.log(error);

    alert("Upload Failed");

  } finally {

    setLoading(false);

    setProgress(0);

  }

};
export default UploadBox;