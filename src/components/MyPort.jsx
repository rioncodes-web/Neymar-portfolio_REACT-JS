import React from 'react'
import messi from '../assets/images/messi.png'
import neymar from '../assets/images/neymar.png'
import ronaldo from '../assets/images/ronaldo.png'
import suarez from '../assets/images/suarez.png'
import bale from '../assets/images/bale.png'
import kroos from '../assets/images/kroos.png'
import modric from '../assets/images/modric.png'
import ramos from '../assets/images/ramos.png'
import cavani from '../assets/images/cavani.png'
export const MyPort = () => {
  return (
    <>
    <section id='myport'>
        <div className='container'>
            <div className='row'>
                <div>
                    <h2 className='font-medium font-vollkorn text-[50px] text-primary text-center mb-[40px]'>My Working Portfolio</h2>
                </div>
            </div>

            <div className='row flex justify-between gap-[29px]'>
                <div className='w-[514px] h-[400px] border border-primary flex justify-center items-center mt-[120px]'>
                    <div className='w-[453px] h-[340px] bg-[#473CAF]'>
                        <img src={messi} alt="messi" />
                    </div>
                </div>
                  <div className='w-[514px] h-[660px] border border-primary flex justify-center items-center mb-[30px]'>
                    <div className='w-[454px] h-[600px] bg-[#C4C4C4]'>
                        <img src={neymar} alt="neymar" />
                    </div>
                </div>
                  <div className='w-[514px] h-[400px] border border-primary flex justify-center items-center mt-[120px]'>
                    <div className='w-[453px] h-[340px] bg-[#D0C186]'>
                        <img src={ronaldo} alt="ronaldo" />
                    </div>
                </div>
            </div>

            <div className='row flex justify-between gap-[29px]'>
                <div className='w-[514px] h-[660px] border border-primary flex justify-center items-center mt-[-140px]'>
                    <div className='w-[454px] h-[600px] bg-[#BE6464]'>
                        <img src={suarez} alt="suarez" />
                    </div>
                </div>
                 <div className='w-[514px] h-[400px] border border-primary flex justify-center items-center'>
                    <div className='w-[453px] h-[340px] bg-[#DDCF39]'>
                        <img src={bale} alt="bale" />
                    </div>
                </div>
                 <div className='w-[514px] h-[660px] border border-primary flex justify-center items-center mt-[-140px]'>
                    <div className='w-[454px] h-[600px] bg-[#450E0E]'>
                        <img src={kroos} alt="kroos" />
                    </div>
                </div>
            </div>

                <div className='row flex justify-between gap-[29px]'>
                <div className='w-[514px] h-[400px] border border-primary flex justify-center items-center mt-[40px]'>
                    <div className='w-[453px] h-[340px] bg-[#473CAF]'>
                        <img src={modric} alt="modric" />
                    </div>
                </div>
                  <div className='w-[514px] h-[660px] border border-primary flex justify-center items-center  mt-[-80px]'>
                    <div className='w-[454px] h-[600px] bg-[#C4C4C4]'>
                        <img src={ramos} alt="ramos" />
                    </div>
                </div>
                  <div className='w-[514px] h-[400px] border border-primary flex justify-center items-center mt-[40px]'>
                    <div className='w-[453px] h-[340px] bg-[#D0C186]'>
                        <img src={cavani} alt="cavani" />
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    </>
  )
}
