import React from 'react'

function Button({btnText}) {
  return (
    <div>
      <button className='py-4 px-7.5 bg-[#89D32A] text-[#FFFFFF] text-[20px] font-bold rounded-[10px] cursor-pointer'>{btnText}</button>
    </div>
  )
}

export default Button
