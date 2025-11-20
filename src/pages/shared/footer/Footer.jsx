import React from "react";
import Logo from "../logo/Logo";
import { NavLink } from "react-router";
import ytlogo from "../../../assets/ytlogo.png";
import xlogo from "../../../assets/xlogo.png";
import fblogo from "../../../assets/fblogo.png";
import linkedinlogo from "../../../assets/linkedinlogo.png";

const Footer = () => {
  return (
    <footer className="footer footer-horizontal max-w-7xl mx-auto footer-center bg-[#0B0B0B] sm:w-[90%] text-primary-content p-10 rounded-xl">
      <aside>
        <div>
          <Logo></Logo>
        </div>
        <p className="text-[#606060]">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to <br />
          business shipments — we deliver on time, every time.
        </p>
      </aside>
      <nav>
        <div className="mb-5">
          <ul className="flex gap-5">
            <li>
              <NavLink to="/services">Services</NavLink>
            </li>
            <li>
              <NavLink to="/coverage">Coverage</NavLink>
            </li>
            <li>
              <NavLink to="/about-us">About Us</NavLink>
            </li>
            <li>
              <NavLink to="/pricing">Pricing</NavLink>
            </li>
            <li>
              <NavLink to="/blog">Blog</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>
        </div>
        <div className="grid grid-flow-col gap-4">
          <a>
            <img src={linkedinlogo}></img>
          </a>
          <a>
            <img src={ytlogo}></img>
          </a>
          <a>
            <img src={xlogo}></img>
          </a>
          <a>
            <img src={fblogo}></img>
          </a>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
