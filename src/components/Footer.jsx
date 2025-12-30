import React from 'react'
import logo from '../assets/images/logo.png';
import { IoLogoFacebook } from "react-icons/io5";
import { FaTwitter } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io5";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { Link } from 'react-router';


export const Footer = () => {
  return (
    <>
    <footer id='footer'>
        <div className='container'>
            <div className='row flex justify-between'>
                <div>
                    <img src={logo} alt="logo" />
                    <p className='mt-[22px] font-normal font-jost text-[15px] text-[#4B7773] w-[282px] leading-[24px]'>Design League is the world’s leading community have for creatives to share, grow, and learn. Design League is the world’s leading community.</p>
                    <div className='flex gap-[14px] mt-[33px]'>
                        <Link><IoLogoFacebook className='text-[21px] text-blue-500'/></Link>
                        <Link><FaTwitter className='text-[21px] text-blue-400'/></Link>
                        <Link><IoLogoInstagram className='text-[21px] text-red-500'/></Link>
                        <Link><FaLinkedinIn className='text-[21px] text-blue-700'/></Link>
                        <Link><FaYoutube className='text-[21px] text-red-600'/></Link>
                    </div>
                </div>
                <div className='flex flex-col'>
                    <h2 className='font-vollkorn font-bold text-[20px] text-[#4B7773] mb-[25px]'>Product</h2>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Features</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Pricing</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Case studies</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Reviews</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Updates</Link>
                </div>
                <div className='flex flex-col'>
                    <h2 className='font-vollkorn font-bold text-[20px] text-[#4B7773] mb-[25px]'>Company</h2>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>About</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Contact us</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Careers</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Culture</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Blog</Link>
                </div>
                 <div className='flex flex-col'>
                    <h2 className='font-vollkorn font-bold text-[20px] text-[#4B7773] mb-[25px]'>Support</h2>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Getting started</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Help center</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Server status</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Report a bug</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Chat support</Link>
                </div>
                <div className='flex flex-col'>
                    <h2 className='font-vollkorn font-bold text-[20px] text-[#4B7773] mb-[25px]'>Downloads</h2>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>iOS</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Android</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Mac</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Windows</Link>
                    <Link className='text-[15px] text-[#4B7773] font-normal font-jost mb-[19px]'>Chrome</Link>
                </div>
            </div>
                <div className='w-full border border-primary'></div>
            <div><h2 className='text-center mt-[30px] mb-[30px] font-jost font-normal text-[12px] text-[#4B7773]'>Copyright © 2023 Design By Estiak. All rights reserved.</h2></div>
        </div>
    </footer>
    </>
  )
}
