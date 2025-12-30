import React from 'react'

export const Subscribe = () => {
  return (
    <>
    <section id='subscribe' className='mb-[90px]'>
        <div className='container'>
            <div className='row py-[37px] bg-[#E5745D] px-[60px] flex justify-between'>
                <div>
                    <h2 className='font-vollkorn font-bold text-[40px] text-[#fff] mb-[5px]'>Subscribe to our Youtube!</h2>
                    <p className='font-normal font-jost text-[18px] text-[#fff] w-[483px]'>Please like and subscribe to my channel and press the bell icon to get new video updates.</p>
                </div>
                <div className='mt-[22px] flex gap-[10px]'>
                    <div className='w-[290px] h-[64px] border border-[#fff] py-[22px] pl-[20px]'>
                        <input className='w-full h-full border-none outline-none font-jost font-normal text-[15px] text-[#fff]' type="email" placeholder='Enter your email'  />
                    </div>
                    <div className='w-[198px] bg-[#fff] flex justify-center items-center h-[65px]'>
                        <button className='w-[188px] border border-[#E5745D] h-[55px] font-medium font-jost text-[#E5745D] text-[18px] cursor-pointer'>Download CV</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}
