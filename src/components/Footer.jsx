import React from "react";
import logo from "../assets/logo.png";
import { FaGoogle } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <div className="mt-[130px] mb-[130px]">
      <div className="container m-auto flex gap-90">
        <div>
          <img src={logo} alt="" className="w-[208px] h-[40px]" />
          <p className="text-[#676767] text-[18px] mt-3.5">
            Build a modern and creative <br /> website with realand
          </p>
          <div className="mt-8 flex gap-2 text-[20px] text-[#6A6A6A]">
            <FaGoogle className="w-11 h-11 bg-[#5a71841f] pt-3 pb-3 rounded-full cursor-pointer" />
            <FaTwitter className="w-11 h-11 bg-[#5a71841f] pt-3 pb-3 rounded-full cursor-pointer" />
            <FaInstagram className="w-11 h-11 bg-[#5a71841f] pt-3 pb-3 rounded-full cursor-pointer" />
            <FaLinkedin className="w-11 h-11 bg-[#5a71841f] pt-3 pb-3 rounded-full cursor-pointer" />
          </div>
        </div>
        <div className="flex gap-36">
          <div>
            <h4 className="font-bold text-[20px] mb-8">Product</h4>
            <ul className="text-[#676767] text-[18px] flex flex-col gap-5">
              <li>
                <a href="#">Landingpage</a>
              </li>
              <li>
                <a href="#">Features</a>
              </li>
              <li>
                <a href="#">Documentation</a>
              </li>
              <li>
                <a href="#">Referral Program</a>
              </li>
              <li>
                <a href="#">Pricing</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[20px] mb-8">Services</h4>
            <ul className="text-[#676767] text-[18px] flex flex-col gap-5">
              <li>
                <a href="#">Documentation</a>
              </li>
              <li>
                <a href="#">Design</a>
              </li>
              <li>
                <a href="#">Themes</a>
              </li>
              <li>
                <a href="#">Illustrations</a>
              </li>
              <li>
                <a href="#">UI Kit</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[20px] mb-8">Company</h4>
            <ul className="text-[#676767] text-[18px] flex flex-col gap-5">
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Terms</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[20px] mb-8">More</h4>
            <ul className="text-[#676767] text-[18px] flex flex-col gap-5">
              <li>
                <a href="#">Documentation</a>
              </li>
              <li>
                <a href="#">License</a>
              </li>
              <li>
                <a href="#">Changelog</a>
              </li>
            </ul>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
}

export default Footer;
