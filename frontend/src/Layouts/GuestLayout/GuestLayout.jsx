import { Outlet } from "react-router-dom";
import GuestHeader from '../GuestLayout/GuestHeader';
import GuestFooter from '../GuestLayout/GuestFooter';
import { useAuth } from "../../contexts/AuthContext";


export default function GuestLayout() {



  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <GuestHeader />

      {/* Page Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>

      {/* Footer */}
      <GuestFooter />
    </div>
  );
}
