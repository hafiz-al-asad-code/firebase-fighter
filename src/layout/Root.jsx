import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar/Navbar";
import { ToastContainer } from "react-toastify";

const Root = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Outlet></Outlet>

      <ToastContainer></ToastContainer>
    </div>
  );
};

export default Root;
