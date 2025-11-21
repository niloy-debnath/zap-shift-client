import React from "react";
import { Outlet } from "react-router";
import AuthImage from "../assets/AuthImage.png";
import Logo from "../pages/shared/logo/Logo";

const AuthLayout = () => {
  return (
    <div className="max-w-7xl mx-auto w-[90%] ">
      <Logo></Logo>
      <div className="flex items-center justify-center mt-18 w-[70%] mx-auto">
        <div className="flex-1">
          <Outlet></Outlet>
        </div>
        <div className="flex-1">
          <img src={AuthImage} alt="" />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
