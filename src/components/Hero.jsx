import React from 'react'

const Hero = () => {
  return (
    <section className='py-20 px-4'>
        <div className='max-w-7xl mx-auto text-center'>
            <h1 className='text-5xl font-bold text-gray-900 mb-6'> Powering Your Future with <span className='text-blue-600'>Inovation</span></h1> 
            <p className='text-xl text-gray-600 mb-8 max-w-3xl mx-auto'>JBM Electro Ventures delivers cutting-edge electrical solutions and products
            tailored to meet your residential, commercial, and industrial needs.</p>
            <div className='flex gap-4 text-sm font-semibold justify-center'>
                <button className='text-white bg-black rounded-lg px-5 py-3 cursor-pointer'>Explore Products</button>
                <button className='text-black shadow-sm py-3 px-5 rounded-lg cursor-pointer border-1 border-gray-300'>Contact Us</button>
            </div>
        </div>
    </section>
  )
}

export default Hero