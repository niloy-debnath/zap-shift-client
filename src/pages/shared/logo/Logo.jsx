import React from "react";
import logo from "../../../assets/logo.png";
import { NavLink } from "react-router";

const Logo = () => {
  return (
    <div>
      <NavLink to="/" className="flex items-end">
        <img src={logo} alt="" />
        <h1 className="text-2xl font-bold -ms-3">ZapShift</h1>
      </NavLink>
    </div>
  );
};

export default Logo;
