import React from 'react'
import { SingleBlog } from '../common/SingleBlog'
import { CiUser } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";
import { FaRegComments } from "react-icons/fa";
import neymar1 from '../assets/images/neymar1.jpg';
import neymar2 from '../assets/images/neymar2.jpg';
import neymar3 from '../assets/images/neymar3.jpg';

export const Blog = () => {
  return (
    <>
    <section id='blog'>
        <div className='container'>
            <div className='row'>
                <h3 className='font-vollkorn font-medium text-[18px] text-second mb-[25px]'>Our blog</h3>
                <h2 className='font-medium font-vollkorn text-[50px] text-primary w-[457px] mb-[53px]'>The Story of Neymar
                in Football Career</h2>
            </div>

            <div className='row mb-[30px]'>
                <SingleBlog uicon={<CiUser className='text-[19px]'/>} user={'By Brian Cumin'} dicon={<IoMdTime  className='text-[19px]'/>} date={'March 27,2023'} cicon={<FaRegComments className='text-[19px]' />} comments={'24 Comments'} image={neymar1} h2={'How many titles has Neymar Jr. won with Brazil and how many did Pele win?| All Football'}/>
            </div>
            <div className='row mb-[30px]'>
                <SingleBlog uicon={<CiUser className='text-[19px]'/>} user={'By Eric Widget'} dicon={<IoMdTime  className='text-[19px]'/>} date={'October 19,2023'} cicon={<FaRegComments className='text-[19px]' />} comments={'03 Comments'} image={neymar2} h2={'Neymar wins French Cup final for PSG but Mbappe suffers ankle injury'}/>
            </div>
            <div className='row mb-[140px]'>
                <SingleBlog uicon={<CiUser className='text-[19px]'/>} user={'By Thomas R. Toe'} dicon={<IoMdTime  className='text-[19px]'/>} date={'April 16,2023'} cicon={<FaRegComments className='text-[19px]' />} comments={'07 Comments'} image={neymar3} h2={'Neymar wins Ligue 1 Player of the Year award'}/>
            </div>
            
        </div>
    </section>
    </>
  )
}
