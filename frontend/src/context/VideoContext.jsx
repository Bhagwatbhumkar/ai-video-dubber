import { createContext, useState } from "react";

export const VideoContext = createContext();

const VideoProvider = ({ children }) => {
  const [video, setVideo] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  // Sarvam dubbed video URL
  const [dubbedVideoUrl, setDubbedVideoUrl] = useState(null);

  return (
    <VideoContext.Provider
      value={{
        video,
        setVideo,

        progress,
        setProgress,

        loading,
        setLoading,

        dubbedVideoUrl,
        setDubbedVideoUrl,
      }}
    >
      {children}
    </VideoContext.Provider>
  );
};

export default VideoProvider;