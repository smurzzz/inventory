import React from 'react'

const Features = () => {
  return (
    <section className='py-16 px-4'>
        <div className='max-w-7xl mx-auto'>
            <h2 className='text-3xl font-bold text-center mb-12'>What we offer</h2>
            
            <div className='grid md:grid-cols-3 gap-8'>
                <div className='p-5 border-gray-100 border-2 rounded-lg'>
                <h3 className='text-lg text-black font-semibold'>Premium Products</h3>
                <p className='text-gray-600'>High-quality electrical components, fixtures, and equipment from trusted brands</p>
                </div>
                 <div className='p-5 border-gray-100 border-2 rounded-lg'>
                <h3 className='text-lg text-black font-semibold'>Premium Products</h3>
                <p className='text-gray-600'>High-quality electrical components, fixtures, and equipment from trusted brands</p>
            </div>
             <div className='p-5 border-gray-100 border-2 rounded-lg'>
                <h3 className='text-lg text-black font-semibold'>Premium Products</h3>
                <p className='text-gray-600'>High-quality electrical components, fixtures, and equipment from trusted brands</p>
            </div>
            
            </div>
        </div>
    </section>
  )
}

export default Features