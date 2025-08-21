import React from 'react'

function CardThree({image,cardThreeText,cardThreeParagraph}) {
  return (
    <div>
      <div className='w-[370px] h-[460px] flex flex-col items-center rounded-[10px]'>
            <div className='mt-9.5 mb-7.5'>{image}</div>
            <h3 className='text-[25px] font-semibold leading-10 text-[#313131] text-center'>{cardThreeText}</h3>
            <p className='w-[280px] text-[17px] leading-6.5 text-[#676767] text-center mt-2.5 mb-2'>{cardThreeParagraph}</p>
        </div>
    </div>
  )
}

export default CardThree
