import React from 'react'

export const SingleBlog = ({h2,image,uicon,dicon,cicon,user,date,comments}) => {
  return (
    <>
    <section id='single_blog'>
        <div className='container'>
            <div className='row'>
                <div className='border border-[#C4C4C4] py-[20px] flex justify-between pl-[40px]'>
                    <div className='mt-[16px]'>
                        <p className='flex items-center gap-[11px] mb-[14px] font-medium font-vollkorn text-[17px] text-primary'>{uicon}{user}</p>
                        <p className='flex items-center gap-[11px] mb-[14px] font-medium font-vollkorn text-[17px] text-primary'>{dicon}{date}</p>
                        <p className='flex items-center gap-[11px]  font-medium font-vollkorn text-[17px] text-primary'>{cicon}{comments}</p>
                    </div>
                    <div className='border border-[#C4C4C4] w-[360px] px-[20px] py-[20px]'>
                        <div className='w-[320px] h-[200px] bg-[#C4C4C4]'>
                            <img className='h-[200px] w-[320px]' src={image} alt="image" />
                        </div>
                    </div>
                    <div>
                        <h2 className='font-medium mt-[60px] pr-[70px] font-vollkorn text-[30px] text-primary w-[490px]'>{h2}</h2>
                    </div>

                </div>
            </div>
        </div>
    </section>
    </>
  )
}
