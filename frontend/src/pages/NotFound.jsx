import { NavLink } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-gray-800">404</h1>
      <p className="mt-2 text-gray-600">Page not found</p>
      <NavLink
        to="/"
        className="inline-block mt-4 text-indigo-600 hover:underline"
      >
        Go Home
      </NavLink>
    </div>
  );
}
