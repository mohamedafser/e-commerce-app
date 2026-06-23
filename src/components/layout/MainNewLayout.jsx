import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Header";
import Footer, { MobileBottomNav } from "../FooterNew";

const MainNewLayout = () => {
  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">
      <Header />
      <Outlet />
      <Footer />
      <MobileBottomNav />
    </div>
  );
};

export default MainNewLayout;
