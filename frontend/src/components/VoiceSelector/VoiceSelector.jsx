const VoiceSelector = () => {
  return (
    <div>
      <label className="block mb-2">
        Voice
      </label>

      <select className="w-full p-3 rounded-lg bg-slate-800">
        <option>My Voice</option>
        <option>Voice 1</option>
        <option>Voice 2</option>
      </select>
    </div>
  );
};

export default VoiceSelector;