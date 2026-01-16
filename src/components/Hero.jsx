import React from 'react';
import { ReactTyped } from 'react-typed';

const Hero = () => {
    return (
        <div className='text-white'>
            <div className='max-w-[800px] -mt-24 w-full h-screen mx-auto flex text-center flex-col justify-center'>
                < p className='text-[#00df9a] font-bold p-2'>GROWING WITH DATA ANALYTICS</p>
                <h1 className='md:text-7xl sm:text-6xl text-4xl font-bold md:py-6'>Grow with data</h1>
                <div className='flex justify-center items-center'>
                    <p className='md:text-5xl sm:text-4xl text-xl font-bold py-4'>Fast, flexible financing for</p>

                    <ReactTyped
                        className='md:text-5xl sm:text-4xl text-xl font-bold pl-2 md:pl-4'
                        strings={['BTB', 'SASS', 'BTC']}
                        typeSpeed={120}
                        backSpeed={140}
                        loop
                    />
                </div>
                <p className='md:text-2xl  text-xl text-gray-500'> Monitor your data analytics to increase revenew for BTB, BTC & SASS platforms.</p>
                <button className='rounded-md font-medium bg-[#00df9a] my-6 mx-auto py-3 w-[200px] text-black'>Get Started</button>
            </div>
        </div>
    )
}


export default Hero