import React from 'react'
import FoodCard from './FoodCard'
import FoodData from '../data/FoodData'

const FoodItems = () => {
  return (
    <div className='w-full flex justify-center items-center gap-10 flex-wrap py-10'>
      {
        FoodData.map((item)=>{
          return <FoodCard key={item.id} id={item.id} name={item.name} price={item.price} desc={item.desc} rating={item.rating} img={item.img} />
        })
      }
        
    </div>
  )
}

export default FoodItems