import React from 'react'
import Item from './Item'
import PriceSummary from './PriceSummary'

const Items = ({ cartItems, removeFromCart, updateQuantity, subtotal, tax, delivery, total }) => {
  return (
    <div>
      <div className='hidden md:flex justify-start gap-51'>
        <h2 className='text-black font-bold'>Added Products</h2>
        <h2 className='text-black font-bold'>Price Details</h2>
      </div>
      <div className='flex flex-col md:flex-row gap-5'>
        <div className='w-full md:w-[60%] flex flex-col gap-2'>
           <h2 className='text-black font-bold md:hidden mb-2'>Added Products</h2>
           {cartItems.length === 0 ? (
             <div className='w-full h-25 flex items-center justify-center bg-gray-50 border border-dashed border-gray-300 rounded text-gray-400 font-medium italic'>
               Your Cart is Empty
             </div>
           ) : (
             cartItems.map((item) => (
               <Item 
                 key={item.id} 
                 item={item} 
                 removeFromCart={removeFromCart} 
                 updateQuantity={updateQuantity} 
               />
             ))
           )}
        </div>

        <div className='w-full md:w-[40%]'>
           <h2 className='text-black font-bold md:hidden mb-2 mt-4'>Price Details</h2>
           <PriceSummary subtotal={subtotal} tax={tax} delivery={delivery} total={total} />
        </div>
      </div>
    </div>

  )
}


export default Items