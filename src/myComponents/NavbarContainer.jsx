import React from "react";
import MyNavbar from "./myNavbar";
import Navigation from "./Navigation";
import Logo from "./Logo";
const NavbarContainer = () => {
  return (
    <>
      <div className="flex items-center justify-between px-20">
        <Logo />
        <MyNavbar />
      </div>
        <Navigation />
    </>
  );
};

export default NavbarContainer;
