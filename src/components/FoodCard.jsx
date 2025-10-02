import React from 'react'
import { AiFillStar } from 'react-icons/ai'

const FoodCard = ({id,name,price,desc,img,rating}) => {
  return (
    <div className='font-bold w-[250px] bg-white p-5 flex flex-col gap-2 rounded-lg'>
        <img src={img} alt=""
        className='w-auto h-[130px] hover:scale-110 cursor-grab transition-all duration-500 ease-in-out' />
        <div className='text-sm flex justify-between'>
          <h2>{name}</h2>
          <span className='text-green-800'>{price}</span>
        </div>
        <p className='text-sm font-normal'>{desc.slice(0,50)}...</p>
        <div className='flex justify-between items-center'>
          <span className='flex justify-center items-center gap-1 '>
            <AiFillStar className='mr-1 text-yellow-500' /> {rating}
          </span>
          <button className='p-1 text-white bg-green-900 hover:bg-green-500 text-sm rounded-xl px-3'>Add to Cart</button>
        </div>
    </div>
  )
}

export default FoodCard