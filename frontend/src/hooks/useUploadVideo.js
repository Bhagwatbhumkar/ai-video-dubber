import { useContext } from "react";
import { VideoContext } from "../context/VideoContext";
import { dubVideo } from "../api";

const useUploadVideo = () => {
  const {
    video,
    setProgress,
    setLoading,
    setDubbedVideoUrl,
  } = useContext(VideoContext);

  const uploadVideo = async () => {
    if (!video) {
      alert("Please select a video first.");
      return;
    }

    try {
      setLoading(true);
      setProgress(0);

      console.log("Starting video dubbing...");

      const data = await dubVideo(video);

      console.log("Dubbing response:", data);

      if (data.success && data.video_url) {
        // Save Sarvam output URL
        setDubbedVideoUrl(data.video_url);

        setProgress(100);

        console.log(
          "Dubbed video URL:",
          data.video_url
        );

        alert("Video dubbed successfully!");
      } else {
        throw new Error(
          "Dubbed video URL was not returned."
        );
      }

    } catch (error) {
      console.error(
        "Video dubbing error:",
        error
      );

      alert(
        error.message ||
        "Video dubbing failed."
      );

    } finally {
      setLoading(false);
    }
  };

  return {
    uploadVideo,
  };
};

export default useUploadVideo;