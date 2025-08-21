import React from 'react'
import CardFour from './CardFour'
import { FaRegStar } from "react-icons/fa";
import avatarOne from "../assets/AvatarOne.png";
import avatarTwo from "../assets/AvatarTwo.png";
import avatarThree from "../assets/AvatarThree.png";


const star = <FaRegStar />
const imageOne = <img src={avatarOne} alt="" /> 
const imageTwo = <img src={avatarTwo} alt="" /> 
const imageThree = <img src={avatarThree} alt="" /> 

function Testimonial() {
  return (
    <div className='container m-auto mt-36 mb-32.5'>
      <div className="text-center">
        <h4 className="w-[262px] text-[18px] text-[#89D32A] font-bold tracking-[2px] border-b-2 border-dashed border-b-black m-auto pb-5">
          TESTIMONIAL
        </h4>
        <h3 className="text-[40px] text-[#313131] font-bold leading-12 py-6">
          What Our Customer Have To Says
        </h3>
        <p className="text-[20px] text-[#676767] leading-6.5">
          We share common trends, strategies ideas, Opinion, short & log <br />
          stories from the team behind company
        </p>
      </div>
      <div className='flex justify-evenly mt-12'>
        <CardFour star={star} cardFourParagraph="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality." image={imageOne}/>
        <CardFour star={star} cardFourParagraph="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality." image={imageTwo}/>
        <CardFour star={star} cardFourParagraph="I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality." image={imageThree}/>
      </div>
    </div>
  )
}

export default Testimonial
