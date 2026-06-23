import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import FloatingMenu from "../FloatingMenu";
const MainLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <FloatingMenu />
    </>
  );
};

export default MainLayout;
