import React from 'react'
import { Star } from 'lucide-react'

const Card = ({ product, onAddToCart }) => {
    return (
        <div className='w-full bg-gray-50 p-2 rounded border border-gray-300'>
            <img className='w-full h-32 object-cover rounded' src={product.image} alt="" />
            <div className='flex justify-between items-center my-1'>
                <p className='font-medium text-black'>{product.name}</p>
                <p className='text-xs text-gray-500 font-bold'>₹{product.price}</p>
            </div>
            <div className='flex items-center justify-between'>
                <p className='text-gray-500 text-xs'>{product.id}</p>
                <div className='flex justify-center items-center'>
                    <Star className='p-1 text-amber-300' />
                    <span className='text-gray-500 text-xs'>{product.rating}</span>
                </div>
            </div>
            <div className='flex justify-end items-center last'>
                <button
                    onClick={() => onAddToCart(product)}
                    className='px-3 py-2 w-full bg-blue-800 rounded text-white text-xs active:scale-98 cursor-pointer'
                >Add to Cart
                </button>
            </div>
        </div>
    )
}

export default Card