const Navbar = () => {
  return (
    <nav className="w-full bg-slate-900 shadow-md">

      <div className="max-w-7xl mx-auto flex items-center justify-between p-5">

        <h1 className="text-3xl font-bold text-blue-500">
          AI Video Dubber
        </h1>

        <div className="space-x-5">

          <button className="text-white hover:text-blue-400">
            Home
          </button>

          <button className="text-white hover:text-blue-400">
            My Videos
          </button>

          <button className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700">
            Login
          </button>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;