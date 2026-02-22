import { NavLink } from "react-router-dom";
import { useState } from "react";

const linkClass = ({ isActive }) => isActive ? "text-indigo-600 font-semibold" : "text-gray-700 hover:text-indigo-600";

export default function GuestHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-md container">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <NavLink to="/" className="text-xl font-bold text-indigo-600">
            MyApp
          </NavLink>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/login" className={linkClass}>
              Login
            </NavLink>

            <NavLink to="/register" className={linkClass}>
              Register
            </NavLink>
          </nav>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-700 text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow">
          <nav className="flex flex-col space-y-2 px-4 py-3">
            <NavLink
              to="/"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              About
            </NavLink>
            <NavLink
              to="/services"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Services
            </NavLink>
            <NavLink
              to="/contact"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Contact
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
