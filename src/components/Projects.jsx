import React from 'react'
import { Link } from 'react-router'

export const Projects = () => {
  return (
    <>
    <section id='project' className='mt-[109px] bg-[#EEEFE0]'>
        <div className='container'>
            <div className='row'>
                <h2 className='font-semibold font-vollkorn text-[40px] text-second text-center underline mb-[140px]'>View all Projects</h2>
            </div>

            <div className='row flex justify-between pb-[140px]'>
                <div>
                    <h3 className='font-medium font-vollkorn text-[18px] text-[#EF8100] mb-[11px]'>OUR SKILLS</h3>
                    <h2 className='font-medium font-vollkorn text-[50px] text-primary w-[544px] leading-[60px] mb-[15px]'>Modern Digital Creative Agency</h2>
                    <p className='font-normal font-jost text-[18px] text-primary w-[544px]'>If you need to redesign your new project, new visual strategy, ux structure or you do have some cool ideas for collaboration</p>
                    <div className='w-[198px] bg-second flex justify-center items-center h-[65px] mt-[40px]'>
                        <button className='w-[188px] border border-[#fff] h-[55px] font-medium font-jost text-[#fff] text-[18px] cursor-pointer'>Download CV</button>
                    </div>
                </div>
                <div>
                    <div className='mb-[30px]'>
                        <div className='flex justify-between'>
                            <p className='font-medium text-[18px] text-primary font-vollkorn mb-[11px]'>Fitness</p>
                            <p className='font-medium text-[18px] text-primary font-vollkorn'>60%</p>
                        </div>
                        <div className='w-[670px] h-[10px] bg-second flex justify-between'><span className='w-[220px] inline-block bg-primary h-[10px] ml-[450px]'></span></div>
                    </div>
                     <div className='mb-[30px]'>
                        <div className='flex justify-between'>
                        <p className='font-medium text-[18px] text-primary font-vollkorn mb-[11px]'>Dribbling</p>
                        <p className='font-medium text-[18px] text-primary font-vollkorn'>85%</p>
                        </div>
                        <div className='w-[670px] h-[10px] bg-second flex justify-between'><span className='w-[110px] inline-block bg-primary h-[10px] ml-[560px]'></span></div>
                    </div>
                     <div className='mb-[30px]'>
                        <div className='flex justify-between'>
                        <p className='font-medium text-[18px] text-primary font-vollkorn mb-[11px]'>Skills</p>
                        <p className='font-medium text-[18px] text-primary font-vollkorn'>90%</p>
                        </div>
                        <div className='w-[670px] h-[10px] bg-second flex justify-between'><span className='w-[90px] inline-block bg-primary h-[10px] ml-[580px]'></span></div>
                    </div>
                     <div className='mb-[30px]'>
                        <div className='flex justify-between'>
                        <p className='font-medium text-[18px] text-primary font-vollkorn mb-[11px]'>Passing</p>
                        <p className='font-medium text-[18px] text-primary font-vollkorn'>70%</p>
                        </div>
                        <div className='w-[670px] h-[10px] bg-second flex justify-between'><span className='w-[160px] inline-block bg-primary h-[10px] ml-[510px]'></span></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    </>
  )
}
