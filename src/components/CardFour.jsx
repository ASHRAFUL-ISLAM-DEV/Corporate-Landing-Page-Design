import React from 'react'
import { RiVerifiedBadgeFill } from "react-icons/ri";

function CardFour({star,cardFourParagraph,image}) {
  return (
    <div>
      <div className='w-[369px] h-[342px] flex flex-col items-start shadow-lg shadow-gray-300 rounded-[10px] px-14'>
        <div className='mt-13 mb-5 flex text-[#F3A100] text-[20px] gap-1'>{star}{star}{star}{star}{star}</div>
        <p className=' text-[17px] leading-8 text-[#676767] text-start mt-2.5 mb-2'>{cardFourParagraph}</p>
        <div className='flex gap-3 items-center mt-7'>
            <div>{image}</div>
            <div>
                <h5 className='font-semibold text-[20px]'>Viola Manisa</h5>
                <p className='flex italic text-[#676767]'><RiVerifiedBadgeFill className="text-[#36B37E] w-5 h-5"/>Verified customer</p>
            </div>
        </div>
    </div>
    </div>
  )
}

export default CardFour
