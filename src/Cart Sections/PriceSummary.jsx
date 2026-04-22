import React from 'react'
import CheckoutButton from './CheckoutButton'

const PriceSummary = ({ subtotal, tax, delivery, total }) => {
    return (
        <div className='w-full'>

            <div className='w-full p-4 rounded border-2 border-orange-300'>
                <div className='flex flex-col gap-5'>
                    <div className='flex justify-between items-center'>
                        <p className='text-xs font-bold'>Subtotal :</p>
                        <p className='text-xs font-bold'>₹{subtotal.toFixed(2)}</p>
                    </div>
                    <div className='flex justify-between items-center'>
                        <p className='text-xs font-bold'>Delivery :</p>
                        <p className='text-xs font-bold'>₹{delivery.toFixed(2)}</p>
                    </div>
                    <div className='flex justify-between items-center'>
                        <p className='text-xs font-bold'>Tax :</p>
                        <p className='text-xs font-bold'>₹{tax.toFixed(2)}</p>
                    </div>
                </div>
                <hr className='text-gray-400 mt-4' />
                <div className='flex justify-between items-center mt-4'>
                    <p className='text-xs font-bold'>Total :</p>
                    <p className='text-xs font-bold'>₹{total.toFixed(2)}</p>
                </div>
            </div>
            <CheckoutButton/>
        </div>
    )
}


export default PriceSummary