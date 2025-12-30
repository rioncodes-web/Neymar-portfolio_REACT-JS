import React from 'react'
import award1 from '../assets/images/01.png'
import award2 from '../assets/images/02.png'
import award3 from '../assets/images/03.png'
import award4 from '../assets/images/04.png'
import award5 from '../assets/images/05.png'
import award6 from '../assets/images/06.png'
import award7 from '../assets/images/07.png'
import award8 from '../assets/images/08.png'
import award9 from '../assets/images/09.png'
export const Awards = () => {
  return (
    <>
    <section id='awards' className='border border-primary mb-[140px]'>
        <div className='container'>
            <div className='row pt-[140px]  pl-[215px] pr-[500px] flex mb-[133px]'>
                <div>
                    <h3 className='font-medium font-vollkorn text-[18px] text-second mb-[24px]'>awards</h3>
                    <h2 className='font-medium text-[50px] font-vollkorn text-primary'>83+ Design Awards</h2>
                </div>
                <div>
                    <p className='font-normal font-jost text-primary text-[18px] w-[440px]'>Solvency based award-winning design director and UI/UX design expert with 10 years of experience in design and management.</p>
                </div>
            </div>
        </div>
          <div className='row'>
                 <div className='flex relative mb-[5px]'>
                    <img className='ml-[55px]' src={award1} alt="award" />
                    <img className='mr-[20px]' src={award2} alt="award" />
                    <img src={award3} alt="award" />
                    <img className='absolute top-[-90%] left-[45%]' src={award4} alt="award" />
                    <img className='mr-[20px]' src={award5} alt="award" />
                    <img className='mr-[20px]' src={award6} alt="award" />
                    <img src={award7} alt="award" />
                    <img className='absolute top-[-95%] right-[20%]' src={award8} alt="award" />
                    <img className='ml-[20px]' src={award9} alt="award" />
                </div>
            </div>
    </section>
    
    </>
  )
}
