import React from 'react'
import { FaArrowRight } from "react-icons/fa";

const RightCardContent = () => {
  return (
    <div className='absolute  top-0 left-0 h-full w-full p-6 flex flex-col justify-between'>
                    <h2 className='bg-white rounded-full h-10 w-10 flex justify-center items-center text-xl font-semibold'>1</h2>
                    <div>
                       <p className='text-l leading-normal text-white mb-14'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. In, provident rem magnam reprehenderit porro nihil?</p>
                        <div className='flex justify-between'>
                        <button className='bg-blue-600 text-white px-4 py-2 font-medium rounded-full'>Satisfied</button>
                        <button className='bg-blue-600 text-white px-3 py-2 font-medium rounded-full '> <FaArrowRight /></button>
                        </div>
                    </div>
    </div>
  )
}

export default RightCardContent
