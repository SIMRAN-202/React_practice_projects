import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex flex-col lg:flex-row justify-between items-center p-4 bg-green-800 text-white'>
        <div>
            <h1 className='text-2xl font-bold'>Flavoro Foods</h1>
        </div>
        <div>
            <input 
            className='px-4 py-1 my-2 border border-white rounded-full text-white bg-green-800 focus:outline-none focus:ring-2 focus:ring-white  w-full lg:w-[20vw]'
            type="search" name="search" placeholder='Search here' autoComplete='off'  />
        </div>
    </nav>
  )
}

export default Navbar