import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-md text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-cyan-400">
          Portfolio
        </h1>
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li className="hover:text-cyan-400 transition duration-300 cursor-pointer">
            Home
          </li>
          <li className="hover:text-cyan-400 transition duration-300 cursor-pointer">
            About
          </li>
          <li className="hover:text-cyan-400 transition duration-300 cursor-pointer">
            Skills
          </li>
          <li className="hover:text-cyan-400 transition duration-300 cursor-pointer">
            Projects
          </li>
          <li className="hover:text-cyan-400 transition duration-300 cursor-pointer">
            Contact
          </li>
        </ul>
        {/* Resume Button */}
        <button className="hidden md:block bg-cyan-400 text-black px-5 py-2 rounded-xl font-semibold hover:bg-cyan-300 transition duration-300">
          Resume
        </button>
        {/* Mobile Menu Button */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 px-6 py-4 space-y-4 text-center">
          <p className="hover:text-cyan-400 cursor-pointer">
            Home
          </p>
          <p className="hover:text-cyan-400 cursor-pointer">
            About
          </p>
          <p className="hover:text-cyan-400 cursor-pointer">
            Skills
          </p>
          <p className="hover:text-cyan-400 cursor-pointer">
            Projects
          </p>
          <p className="hover:text-cyan-400 cursor-pointer">
            Contact
          </p>
          <button className="bg-cyan-400 text-black px-5 py-2 rounded-xl font-semibold">
            Resume
          </button>
        </div>
      )}
    </nav>
  );
};
export default Navbar;