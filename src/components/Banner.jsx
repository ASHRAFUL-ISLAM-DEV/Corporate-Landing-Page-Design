import React from 'react'
import bannerImg from "../assets/bannerImg.png";
import Button from './Button';


const Banner = () => {
  return (
    <div className=' flex justify-between mt-11'>
      <div className='w-[60%] ml-49 '>
        <h1 className='text-[70px] font-bold leading-[90px] text-[#313131] mt-21'>We Are Ready To <br />Make Your New <br /> Life Happier.</h1>
        <p className='text-2xl text-[#676767] leading-9 mt-7.5'>We work with several leading insurance companies to secure <br /> insurance coverages tailored to meet your needs.</p>
        <div className='mt-10'>
            <Button btnText="Get a consultation"/>
        </div>
      </div>
      <div >
        <img src={bannerImg} alt="bannerImage" />
      </div>
    </div>
  )
}

export default Banner
