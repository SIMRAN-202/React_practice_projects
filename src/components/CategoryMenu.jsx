import React from 'react'

const CategoryMenu = () => {
  return (
    <div>
        <h3 className='text-xl font-semibold px-4 py-2'>Find the best food</h3>
        <div className='flex gap-4 overflow-x-scroll scroll-smooth lg:overflow-x-hidden my-4 px-4'>
            <button className='px-3 py-2 text-center border border-white rounded-2xl text-white bg-green-800 focus:outline-none focus:ring-2 focus:ring-white hover:bg-green-400 hover:text-green-800'>All</button>
            <button className='px-3 py-2 text-center border border-white rounded-2xl text-white bg-green-800 focus:outline-none focus:ring-2 focus:ring-white hover:bg-green-400 hover:text-green-800'>Lunch</button><button className='px-3 py-2 text-center border border-white rounded-2xl text-white bg-green-800 focus:outline-none focus:ring-2 focus:ring-white hover:bg-green-400 hover:text-green-800'>Breakfast</button><button className='px-3 py-2 text-center border border-white rounded-2xl text-white bg-green-800 focus:outline-none focus:ring-2 focus:ring-white hover:bg-green-400 hover:text-green-800'>Dinner</button><button className='px-3 py-2 text-center border border-white rounded-2xl text-white bg-green-800 focus:outline-none focus:ring-2 focus:ring-white hover:bg-green-400 hover:text-green-800'>Snacks</button>
        </div>
    </div>
  )
}

export default CategoryMenu