import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "/logo.jpg";

function PageNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 bg-black/70 backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center text-2xl font-extrabold gap-3 text-white">
          <img
            src={logo}
            alt="logo"
            className="w-12 h-12 rounded-full shadow-md border-2 border-green-400"
          />
          LarYab
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-green-400"
                    : "text-white hover:text-green-400"
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-green-400"
                    : "text-white hover:text-green-400"
                }`
              }
            >
              Pricing
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-green-400"
                    : "text-white hover:text-green-400"
                }`
              }
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/login"
              className="px-4 py-2 rounded-md font-semibold bg-green-500 text-black hover:bg-transparent hover:text-green-400 hover:border hover:border-green-500 transition-all duration-300"
            >
              Login
            </NavLink>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <span className="text-3xl">&times;</span>
          ) : (
            <span className="text-3xl">&#9776;</span>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className=" flex flex-col md:hidden bg-black/90 text-white px-6 py-4 space-y-4 animate-fadeIn">
          <NavLink to="/"
           onClick={() => setIsOpen(false)}
               className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-green-400"
                    : "text-white hover:text-green-400"
                }`
              }           >Home</NavLink>
          <NavLink to="/pricing" 
          onClick={() => setIsOpen(false)}
className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-green-400"
                    : "text-white hover:text-green-400"
                }`
              }          >Pricing</NavLink>
          <NavLink to="/about" 
          onClick={() => setIsOpen(false)}
className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-green-400"
                    : "text-white hover:text-green-400"
                }`
              }          >About Us</NavLink>
          <NavLink
            to="/login"
            onClick={() => setIsOpen(false)}
className={({ isActive }) =>
                `transition-colors duration-300 ${
                  isActive
                    ? "text-green-400"
                    : "text-white hover:text-green-400"
                }`
              }          >
            Login
          </NavLink>
        </div>
      )}
    </nav>
  );
}
export default PageNav;
