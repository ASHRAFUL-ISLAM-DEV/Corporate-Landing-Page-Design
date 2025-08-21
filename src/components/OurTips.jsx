import React from 'react'
import CardThree from './CardThree'
import OurTipsImgOne from "../assets/OurTipsImgOne.png";
import OurTipsImgTwo from "../assets/OurTipsImgTwo.png";
import OurTipsImgThree from "../assets/OurTipsImgThree.png";

const ImageOne = <img src={OurTipsImgOne} alt="" />
const ImageTwo = <img src={OurTipsImgTwo} alt="" />
const ImageThree = <img src={OurTipsImgThree} alt="" />


function OurTips() {
  return (
    <div className='container m-auto'>
      <div className="text-center mb-12">
        <h4 className="w-[262px] text-[18px] text-[#89D32A] font-bold tracking-[2px] border-b-2 border-dashed border-b-black m-auto pb-5">
          OUR TIPS FOR YOU
        </h4>
        <h3 className="text-[40px] text-[#313131] font-bold leading-12 py-6">
          Reinventing Your Protection
        </h3>
        <p className="text-[20px] text-[#676767] leading-6.5">
          We share common trends, strategies ideas, opinion, short & log <br />
          stories from the team behind company
        </p>
      </div>
      <div className='flex justify-evenly'>
        <CardThree image={ImageOne}/>
        <CardThree image={ImageTwo} cardThreeText="How to prevent and protect your family from Carbon monoxide" cardThreeParagraph="We share common trends, strategies ideas, opinion, short & log
        stories from the team behind company."/>
        <CardThree image={ImageThree}/>
      </div>
    </div>
  )
}

export default OurTips
