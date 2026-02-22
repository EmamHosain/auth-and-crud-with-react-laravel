import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";

const linkClass = ({ isActive }) =>
  isActive
    ? "text-indigo-600 font-semibold"
    : "text-gray-700 hover:text-indigo-600";

export default function AuthHeader() {
  const [open, setOpen] = useState(false);
  const {logout} = useAuth();

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <NavLink to="/" className="text-xl font-bold text-indigo-600">
            MyApp
          </NavLink>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6">
            <NavLink to="/auth/home" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/auth/all-product" className={linkClass}>
              All Product
            </NavLink>

             <NavLink to="/auth/add-product" className={linkClass}>
              Add Product
            </NavLink>

            <NavLink to="/auth/contact" className={linkClass}>
              Contact
            </NavLink>

             <button onClick={logout}>
              Logout
            </button>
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
              to="/all-product"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              All Products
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
