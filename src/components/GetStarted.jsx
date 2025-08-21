import React from 'react'
import Button from './Button'

function GetStarted() {
  return (
    <div className='bg-[#313131] pb-[130px]'>
      <div className='container m-auto text-center pt-32.5 text-[#FFFFFF]'>
        <h2 className='text-[40px] font-bold leading-15'>Ready To Get Insured? Submit Your Request <br /> And Hear Back As Soon As Tomorrow.</h2>
        <div className='flex justify-center gap-2 items-center mt-5'>
            <input type="email" placeholder='Your Email' className='w-80 h-14 pl-4 bg-[#FFFFFF] text-[#676767] rounded-[10px]' />
            <Button btnText="Get started"/>
        </div>
        <p className='text-[#ffffffbb] mt-7.5 leading-7'>Get a response tomorrow if you submit by 9 PM today. If we received after <br /> 9 PM will get a reponse the following day.</p>
      </div>
    </div>
  )
}

export default GetStarted
