import { createBrowserRouter } from "react-router-dom";

import GuestLayout from "./Layouts/GuestLayout/GuestLayout";
import AuthLayout from "./Layouts/AuthLayout/AuthLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";


import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Index from "./pages/Index";
import AllProduct from "./pages/product/AllProduct";
import AddProduct from "./pages/product/AddProduct";
import EditProduct from "./pages/product/EditProduct";

const router = createBrowserRouter([
  {
    path: "/",
    element: <GuestRoute />,

    children: [
      {
        element: <GuestLayout />,
        children: [
          { index: true, element: <Index /> },
          { path: "login", element: <Login /> },
          { path: "register", element: <Register /> },
        ],
      },
    ],
  },

  {
    path: "/auth",
    element: <ProtectedRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { index: true, path: "home", element: <Home /> },
          { path: "all-product", element: <AllProduct /> },
          { path: "add-product", element: <AddProduct /> },
          { path: "edit-product/:id", element: <EditProduct /> },
          { path: "contact", element: <Contact /> },
          
        ],
      },
    ],
  },

  { path: "*", element: <NotFound /> },
]);

export default router;
