import React from 'react'
import benefitsImgOne from "../assets/benefitsImgOne.png";
import benefitsImgTwo from "../assets/benefitsImgTwo.png";
import benefitsImgThree from "../assets/benefitsImgThree.png";
import benefitsImgFour from "../assets/benefitsImgFour.png";
import benefitsImgFive from "../assets/benefitsImgFive.png";
import CardTwo from './CardTwo';

const ImageOne = <img src={benefitsImgOne} alt="" />
const ImageTwo = <img src={benefitsImgTwo} alt="" />
const ImageThree = <img src={benefitsImgThree} alt="" />
const ImageFour = <img src={benefitsImgFour} alt="" />
const ImageFive = <img src={benefitsImgFive} alt="" />


function YourBenefits() {
  return (
    <div className='container m-auto mt-32.5 mb-32.5'>
      <div className="text-center">
        <h4 className="w-[262px] text-[18px] text-[#89D32A] font-bold tracking-[2px] border-b-2 border-dashed border-b-black m-auto pb-5">
          YOUR BENEFITES
        </h4>
        <h3 className="text-[40px] text-[#313131] font-bold leading-12 py-6">
          We’re Your Right Insurance Advocate
        </h3>
        <p className="text-[20px] text-[#676767] leading-6.5">
          We work with several leading insurance companies to secure insurance
          <br /> coverages tailored to meet your needs.
        </p>
      </div>
      <div className='flex justify-between mt-12'>
        <CardTwo cardTwoText="We’re unbiased" cardTwoParagraph="Our online tools help you decide what
        product is best for you. We’re here to insurance plan you choose." image={ImageOne} />
        <CardTwo cardTwoText="We have the best prices" cardTwoParagraph="Our insurance plans offers are priced the same everywhere else. We just make them easier for you to find." image={ImageTwo} />
        <CardTwo cardTwoText="We’re your insurance advocate" cardTwoParagraph="We will deal with the insurance
        companies for you, even after you’ve bought your plan." image={ImageThree} />
      </div>
      <div className='flex justify-evenly mt-19'>
        <CardTwo cardTwoText="We’re availabe 24/7" cardTwoParagraph="We have your back 24/7 between our online chat function, email and telephone support." image={ImageFour} />
        <CardTwo cardTwoText="We make insurance simple" cardTwoParagraph="We’re commited to making applying for insurance as simple as can  be for our customers." image={ImageFive} />
      </div>
    </div>
  )
}

export default YourBenefits
