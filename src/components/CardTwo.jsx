import React from 'react'

function CardTwo({cardTwoText, cardTwoParagraph, image}) {
  return (
    <div>
      <div className='w-[370px] h-[377px] flex flex-col items-center shadow-lg shadow-gray-300 rounded-lg transition delay-100 duration-200 ease-linear hover:-translate-y-1 hover:scale-110'>
            <div className='mt-9.5 mb-7.5'>{image}</div>
            <h3 className='text-[25px] font-bold leading-8 text-[#313131]'>{cardTwoText}</h3>
            <p className='w-[280px] text-[18px] leading-7 text-[#676767] text-center mt-4 mb-2'>{cardTwoParagraph}</p>
        </div>
    </div>
  )
}

export default CardTwo
