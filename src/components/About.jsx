import React from 'react'
import aboutimg from '../assets/images/Rectangle 4312.png'
import aboutimg2 from '../assets/images/Rectangle 4313.png'
export const About = () => {
  return (
    <>
    <section id='aboutMe' className='pt-[120px]'>
        <div className='container'>
            <div className='row'>
                <div>
                    <h2 className='font-medium font-vollkorn text-second text-[19px]'>About me</h2>
                    <p className='font-medium font-vollkorn text-[50px] text-primary w-[685px] mt-[11px]'>At The Heart of Design is An Opportunity to Problem Solve.</p>
                </div>
            </div>

            <div className='row mb-[240px] flex justify-between'>
                <div className='w-[740px] h-[420px] bg-[#87BEAD] mt-[41px] relative'>
                    <img src={aboutimg} alt="about_me" />
                    <img className='absolute top-0 right-0' src={aboutimg2} alt="about_me" />
                </div>
                <div>
                    <p className='w-[440px] font-jost text-[18px] font-normal text-primary mb-[51px]'>Solvency based award-winning design director and UI/UX design expert with 10 years of experience in design and management.
                    Internum various sit a met mattes ululate denim. Orcin asellus celestas tells rut rum tells pelletised eu. Nunc pulvinar supine et ligula albacore.</p>
                    <div className='w-[198px] bg-second flex justify-center items-center h-[65px]'>
                        <button className='w-[188px] border border-[#fff] h-[55px] font-medium font-jost text-[#fff] text-[18px] cursor-pointer'>Download CV</button>
                    </div>
              
                </div>
            </div>
        </div>
    </section>
    
    
    </>
  )
}
