const ProgressBar = ({ progress }) => {
  return (
    <div className="mt-5">

      <div className="flex justify-between mb-2">
        <span>Uploading...</span>
        <span>{progress}%</span>
      </div>

      <div className="w-full h-4 bg-gray-700 rounded-full">

        <div
          className="h-4 bg-blue-600 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>

      </div>

    </div>
  );
};

export default ProgressBar;