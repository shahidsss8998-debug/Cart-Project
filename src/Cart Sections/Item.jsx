import { Trash2, Star, Plus, Minus } from 'lucide-react'
import React from 'react'

const Item = ({ item, removeFromCart, updateQuantity }) => {
    return (
        <div className='w-full h-25 bg-gray-50 p-1.5 rounded flex gap-3 border border-gray-100 '>
            {/* 30% Image Section */}
            <div className='w-[30%] shrink-0'>
                <img className='w-full h-full object-cover rounded' src={item.image} alt={item.name} />
            </div>

            {/* 70% Content Section */}
            <div className='w-[70%] flex flex-col justify-between py-0.5'>
                <div className='flex flex-col gap-1'>
                    <div className='flex justify-between items-start'>
                        <div className='flex-1'>
                            <p className='text-xs font-semibold text-black'>{item.name}</p>
                            <p className='text-gray-500 text-[10px]'>{item.id}</p>
                        </div>
                        <div className='text-right'>
                            <p className='text-xs font-bold text-black'>₹{item.price}.00</p>
                        </div>
                    </div>

                    <div className='flex items-center gap-1 mt-1'>
                        <Star className='text-amber-400 fill-amber-400' size={12} />
                        <span className='text-gray-500 text-[10px] font-medium'>{item.rating}</span>
                    </div>
                </div>

                <div className='flex justify-between items-center mt-2'>
                    <div className='flex items-center border border-gray-200 rounded overflow-hidden'>
                        <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className='px-2 py-0.5 bg-gray-100 hover:bg-gray-200 text-xs transition-colorsc cursor-pointer active:scale-98'
                        >
                            <Minus size={10} />
                        </button>
                        <span className='px-2 text-[10px] font-bold'>{item.quantity}</span>
                        <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className='px-2 py-0.5 bg-gray-100 hover:bg-gray-200 text-xs transition-colorsc cursor-pointer active:scale-98'
                        >
                            <Plus size={10} />
                        </button>
                    </div>
                    
                    <button 
                        onClick={() => removeFromCart(item.id)}
                        className='p-1.5 text-red-500 hover:bg-red-50 rounded-full transition-colors cursor-pointer active:scale-98'
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Item