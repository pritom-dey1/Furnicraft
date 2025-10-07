import React from 'react'
import { Link } from 'react-router'

const ProductCard = ({product}) => {
  return (
    <Link to={`/Card-details/${product.id}`}>
    <div className='bg-[#f2f5ff] p-4 rounded-[10px] w-[400px] h-[430px] flex flex-col items-stretch justify-between border-[1px] border-[#10182836] shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300'>
       <div>
        <img className='object-cover rounded-[5px] h-[300px] w-full' src={product.image} alt="" />
        <h2 className='text-2xl font-medium text-[#101828]'>{product.name}</h2>
        <p>{product.description}</p>
       </div>
        <div className='flex w-full justify-between'>
            <span className='font-semibold text-[#101828]'>${product.price}</span>
            <span className='font-semibold text-[#101828]'>{product.category}</span>
        </div>
    </div>
    </Link>
  )
}

export default ProductCard