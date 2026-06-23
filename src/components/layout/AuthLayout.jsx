import React from "react";
import { Outlet, useLocation } from "react-router-dom";

const AuthLayout = () => {
  const location = useLocation();

  const hideAlreadyLoggeIn = location.pathname === "/sign-in";
  return (
    <div className="bg-[#fcf8ff] text-[#1b1b24] min-h-screen flex flex-col overflow-x-hidden font-sans">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 w-full z-50 bg-transparent">
        <div className="max-w-[1280px] mx-auto flex justify-between items-center px-4 md:px-12 py-6">
          <a
            className="text-2xl font-extrabold tracking-tight text-[#3525cd]"
            href="/"
          >
            [COMPANY_NAME]
          </a>
          {!hideAlreadyLoggeIn && (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-[#464555] hidden md:inline">
                Already have an account?
              </span>
              <a
                className="text-sm font-bold text-[#3525cd] hover:underline"
                href="/sign-in"
              >
                Log in
              </a>
            </div>
          )}
        </div>
      </header>
      <Outlet />
      {/* Simple Footer */}
      <footer className="w-full bg-white py-6 mt-auto border-t border-[#e4e1ee]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#464555]">
            © 2024 [COMPANY_NAME] Marketplace. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a className="text-xs text-[#464555] hover:text-[#3525cd]" href="#">
              Support
            </a>
            <a className="text-xs text-[#464555] hover:text-[#3525cd]" href="#">
              Contact
            </a>
            <a className="text-xs text-[#464555] hover:text-[#3525cd]" href="#">
              System Status
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AuthLayout;
