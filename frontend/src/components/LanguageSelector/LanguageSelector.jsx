const LanguageSelector = () => {
  return (
    <div>
      <label className="block mb-2">
        Output Language
      </label>

      <select className="w-full p-3 rounded-lg bg-slate-800">
        <option>English</option>
        <option>Hindi</option>
        <option>Marathi</option>
        <option>Tamil</option>
        <option>Telugu</option>
      </select>
    </div>
  );
};

export default LanguageSelector;