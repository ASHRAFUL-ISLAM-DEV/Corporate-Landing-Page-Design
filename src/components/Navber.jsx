import React from "react";
import logo from "../assets/logo.png";
import greenShade from "../assets/green-shade.png";
import Button from "./Button";

const Navber = () => {
  return (
    <div>
      <img src={greenShade} alt="" className=" absolute top-0 left-0"/>
      <nav className="container m-auto mt-12.5 flex justify-between items-center relative">
        <div>
          <img src={logo} alt="logo" />
        </div>
        <div>
            <ul className="flex text-[#676767] gap-15 text-[20px]">
                <li><a href="#">Home</a></li>
                <li><a href="#">Pages</a></li>
                <li><a href="#">Services</a></li>
                <li><a href="#">Portfolio</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Contact Us</a></li>
            </ul>
        </div>
        <div>
            <Button btnText="Call Now"/>
        </div>
      </nav>
    </div>
  );
};

export default Navber;
