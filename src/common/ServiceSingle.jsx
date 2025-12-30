import React from 'react'
import gol from '../assets/images/gol.png'

export const ServiceSingle = ({image,h2,p,arrow}) => {
  return (
    <>
    <section id='serviceSingle'>
        <div className='container'>
            <div className='row'>
                <div className='w-[410px] h-[450px]  bg-[#fff] pt-[50px] pl-[50px]'>
                    <div>
                        <img className=' mb-[64px]' src={image} alt="icon" />
                    </div>
                    <h2 className='font-extrabold font-vollkorn text-[24px] text-primary'>{h2}</h2>
                    <p className='font-normal font-jost text-[16px] text-primary mb-[75px] mt-[17px] w-[300px]'>{p}</p>
                    <div className='text-[29px]'>{arrow}</div>
                    <div className='ml-[161px] mt-[37px]'>
                        <img src={gol} alt="gol" />
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}
