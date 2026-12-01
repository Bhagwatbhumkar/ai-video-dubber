import { useContext } from "react";

import Navbar from "../components/Navbar/Navbar";
import UploadBox from "../components/UploadBox/UploadBox";
import LanguageSelector from "../components/LanguageSelector/LanguageSelector";
import VoiceSelector from "../components/VoiceSelector/VoiceSelector";
import Footer from "../components/Footer/Footer";

import useUploadVideo from "../hooks/useUploadVideo";
import { VideoContext } from "../context/VideoContext";


const Home = () => {

  const {
    dubbedVideoUrl,
    loading,
  } = useContext(VideoContext);

  const { uploadVideo } = useUploadVideo();


  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto py-12">

        <h1 className="text-6xl font-bold text-center">
          AI Video Dubbing
        </h1>

        <p className="text-center text-gray-400 mt-5 text-xl">
          Translate any video into your own cloned voice.
        </p>


        {/* Upload Video */}
        <div className="mt-12">
          <UploadBox />
        </div>


        {/* Language + Voice */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">

          <LanguageSelector />

          <VoiceSelector />

        </div>


        {/* Dub Button */}
        <button
          onClick={uploadVideo}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 mt-10 py-4 rounded-xl text-xl font-semibold transition"
        >
          {loading
            ? "Dubbing Video..."
            : "Upload & Process"}
        </button>


        {/* Dubbed Video */}
        {dubbedVideoUrl && (

          <div className="mt-12">

            <h2 className="text-3xl font-bold text-center mb-6">
              Your Marathi Dubbed Video 🎬
            </h2>


            <video
              src={dubbedVideoUrl}
              controls
              className="w-full rounded-xl shadow-lg"
            />


            <a
              href={dubbedVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center mt-6 bg-green-600 hover:bg-green-700 py-3 rounded-xl text-lg font-semibold"
            >
              Open Dubbed Video
            </a>

          </div>

        )}

      </div>

      <Footer />
    </>
  );
};


export default Home;