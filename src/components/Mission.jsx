import React from 'react'

const Mission = () => {
  return (
    <section className='bg-white py-16 px-4'>
        <div className='max-w-7xl mx-auto grid md:grid-cols-2 gap-8'>
            <div className='py-5 px-10 border-1 border-gray-200 rounded-lg'>
                <p className='text-black mb-3 font-semibold text-lg'>Our Mission</p>
                <p className='text-gray-600 '>To provide high-quality, innovative electrical products and services that enhance the lives of our customers while maintaining the highest standards of safety, reliability, and sustainability.</p>
            </div>
             <div className='py-5 px-10 border-1 border-gray-200 rounded-lg'>
                <p className='text-black mb-3 font-semibold text-lg'>Our Vision</p>
                <p className='text-gray-600'>To be the leading provider of electrical solutions in the region, recognized for our commitment to innovation, customer satisfaction, and environmental responsibility.</p>
            </div>
        </div>
    </section>
  )
}

export default Mission