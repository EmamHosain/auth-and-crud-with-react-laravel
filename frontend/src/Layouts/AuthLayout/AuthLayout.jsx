import { Outlet } from "react-router-dom";
import AuthHeader from '../AuthLayout/AuthHeader';
import AuthFooter from '../AuthLayout/AuthFooter';


export default function AuthLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <AuthHeader />

      {/* Page Content */}
      <main className="px-4 py-6">
        <Outlet />
      </main>

      {/* Footer */}
      <AuthFooter />
    </div>
  );
}
