import React from 'react'
import { ServiceSingle } from '../common/ServiceSingle'
import { FaArrowRight } from "react-icons/fa";
import icon from '../assets/images/icon.png'
import icon2 from '../assets/images/icon copy.png'
import icon3 from '../assets/images/icon copy 2.png'
export const Service = () => {
  return (
    <>
    <section id='service' className='pt-[112px]'>
        <div className='container'>
            <div className='row text-center'>
                <h3 className='text-[18px] text-second font-medium font-vollkorn mb-[25px]'>Service</h3>
                <h2 className='font-medium font-vollkorn text-[50px] text-primary w-[475px] m-auto'>09+ Years Experience
                in This Field</h2>
            </div>

            <div className='row mt-[40px] flex justify-between gap-[30px] mb-[248px]'>
                <div><ServiceSingle image={icon} h2={'Dribbling'} p={'Facilizes sed odic morbid quiz commodore odic nexus et malasadas fames research and brand strategy system.'} arrow={<FaArrowRight className='cursor-pointer'/>}/></div>
                <div><ServiceSingle image={icon2} h2={'Skills'} p={'Facilizes sed odic morbid quiz commodore odic nexus et malasadas fames research and brand strategy system.'} arrow={<FaArrowRight className='cursor-pointer'/>}/></div>
                <div><ServiceSingle image={icon3} h2={'Goal & Assists'} p={'Facilizes sed odic morbid quiz commodore odic nexus et malasadas fames research and brand strategy system.'} arrow={<FaArrowRight className='cursor-pointer'/>}/></div>
                
                

            </div>
        </div>
    </section>
    
    </>
  )
}
