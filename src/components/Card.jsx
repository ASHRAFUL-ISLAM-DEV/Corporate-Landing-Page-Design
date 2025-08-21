import React from 'react'
import { TiArrowRight } from "react-icons/ti";

function Card({cardText,cardParagraph,image}) {
  return (
    <div>
      <div className='w-[370px] h-[377px] flex flex-col items-center shadow-lg shadow-gray-300 rounded-lg transition delay-100 duration-200 ease-linear hover:-translate-y-1 hover:scale-110'>
        <div className='mt-9.5 mb-7.5'>{image}</div>
        <h3 className='text-[25px] font-bold leading-8 text-[#313131]'>{cardText}</h3>
        <p className='w-[280px] text-[18px] leading-7 text-[#676767] text-center mt-4 mb-2'>{cardParagraph}</p>
        <button className='flex items-center font-bold text-2xl cursor-pointer text-[#313131]'>Learn more <TiArrowRight className='text-[22px] mt-1.5'/></button>
      </div>
    </div>
  )
}

export default Card
