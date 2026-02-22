import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  isActive
    ? "text-indigo-600 font-medium"
    : "text-gray-600 hover:text-indigo-600";

export default function GuestFooter() {
  return (
    <footer className="bg-gray-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Brand */}
          <div>
            <h2 className="text-xl font-bold text-indigo-600">MyApp</h2>
            <p className="mt-2 text-gray-600 text-sm">
              Building modern web applications with React & Laravel.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 uppercase mb-3">
              Menu
            </h3>
            <ul className="space-y-2">
              <li><NavLink to="/" end className={linkClass}>Home</NavLink></li>
              <li><NavLink to="/about" className={linkClass}>About</NavLink></li>
              <li><NavLink to="/services" className={linkClass}>Services</NavLink></li>
              <li><NavLink to="/contact" className={linkClass}>Contact</NavLink></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 uppercase mb-3">
              Contact
            </h3>
            <ul className="text-gray-600 text-sm space-y-2">
              <li>Email: support@myapp.com</li>
              <li>Phone: +880 1234-567890</li>
              <li>Dhaka, Bangladesh</li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 mt-8 pt-6 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} MyApp. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
