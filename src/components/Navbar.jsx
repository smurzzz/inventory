import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-white shadow-sm border-b'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='flex justify-between items-center h-16'>
                <span className='text-xl font-bold text-gray-900'>JBM Electro Ventures</span>
                <div className='flex gap-4'>

                        <button className='border-1 text-sm font-semibold border-gray-300 px-5 py-3 rounded-lg text-black'>Sign In</button>
  
                    <button className='py-3 px-5 text-sm font-semibold bg-black text-white rounded-lg'>Get Started</button>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar