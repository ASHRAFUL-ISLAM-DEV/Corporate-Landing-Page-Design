import React from "react";
import Card from "./Card";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import servicesImgOne from "../assets/servicesImg1.png";
import servicesImgTwo from "../assets/servicesImg2.png";
import servicesImgThree from "../assets/servicesImg3.png";
import servicesImg from "../assets/servicesImg.png";
import quoteLeft from "../assets/quoteLeft.png";

const ImageOne = <img src={servicesImgOne} alt="" />;
const ImageTwo = <img src={servicesImgTwo} alt="" />;
const ImageThree = <img src={servicesImgThree} alt="" />;

function OurServices() {
  return (
    <div className="container m-auto mt-31.5">
      <div className="text-center">
        <h4 className="w-[262px] text-[18px] text-[#89D32A] font-bold tracking-[2px] border-b-2 border-dashed border-b-black m-auto pb-5">
          OUR SERVICES
        </h4>
        <h3 className="text-[40px] text-[#313131] font-bold leading-12 py-6">
          Insurance made simple for you
        </h3>
        <p className="text-[20px] text-[#676767] leading-6.5">
          We work with several leading insurance companies to secure insurance
          <br /> coverages tailored to meet your needs.
        </p>
      </div>
      <div className="mt-39 mb-32.5 flex justify-between">
        <Card
          cardText="Home insurance"
          cardParagraph="Home insurance is a type of insurance policy that provides cover for your home."
          image={ImageOne}
        />
        <Card
          cardText="Life Insurance"
          cardParagraph="Helping you bridge gaps in your health care coverage during times of transition"
          image={ImageTwo}
        />
        <Card
          cardText="Car Insurance"
          cardParagraph="Car insurance is a type of insurance policy that provides cover for your car."
          image={ImageThree}
        />
      </div>
      <div className="w-full h-auto bg-no-repeat bg-cover bg-center rounded-xl p-14 bg-[url(assets/servicesImg.png)]" /*style={{ backgroundImage: `url(${servicesImg})` }}*/>
        <div className="bg-[#FFFFFF] w-[447px] h-[492px] rounded-[16px]">
          <img src={quoteLeft} alt="" className="p-12" />
          <p className="w-[356px] text-[25px] font-semibold leading-10 ml-12 text-[#676767]">This platform is one of the best companies I have dealt with in Russia. They’re always happy to help, and I wouldn’t hesitate to recommend them.</p>
          <h4 className="ml-12 mt-7.5 font-bold text-[20px]">Daniel Anderson</h4>
          <p className="flex items-center text-[#676767] italic ml-12"><RiVerifiedBadgeFill className="text-[#36B37E] w-5 h-5"/>Verified customer</p>
        </div>
      </div>
      
    </div>
  );
}

export default OurServices;
