import React from 'react'
import { Link } from 'react-router'
import bg from '../assets/images/shape.png'
import banner from '../assets/images/Image.png'
import bannerbg from '../assets/images/Rectangle 4311.png'
export const Banner = () => {
  return (
    <>
    <section id='banner' className='pt-[63px] pb-[141px] !bg-[#dccfc080]'>
        <div className='container'>
            <div className='row flex justify-between'>
            <div className='col'>
                <div className='bannerText mt-[139px]'>
                    <h2 className='text-[18px] text-second font-vollkorn mb-[17px] font-medium'>PROFFESIONAL FOOTBALLER</h2>
                    <h1 className='text-[120px] text-primary font-bold font-vollkorn w-[927px] leading-[110px]'>Neymar Product <span>Portfolio</span></h1>
                    <p className='mt-[9px] font-normal text-primary text-[20px] font-jost w-[744px] mb-[25px]'>You can find me on Dribble, Instagram, LinkedIn, Behance or Facebook. I'm working at User interface or User experience.</p>
                    <Link className='text-[40px] text-second font-semibold font-vollkorn underline' to={'#'}>Neymar@gmail.com </Link>
                    
                </div>
            </div>

            <div className='col relative'>
                <div className=''><img src={bg} alt="" /></div>
                <div className='absolute top-[2%]'><img src={banner} alt="banner" /></div>
                <div className='absolute top-[10%] left-[15%]'><img src={bannerbg} alt="" /></div>

            </div>
            </div>
        </div>
    </section>
    </>
  )
}
