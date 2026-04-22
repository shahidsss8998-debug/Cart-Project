import React from 'react'
import CartItems from '../Cart Sections/CartItems'

const Cart = ({ cartItems, removeFromCart, updateQuantity, subtotal, tax, delivery, total }) => {
    return (
        <div className='w-full bg-gray-100 rounded-2xl border-2 border-blue-500 p-3'>
            <CartItems 
                cartItems={cartItems} 
                removeFromCart={removeFromCart} 
                updateQuantity={updateQuantity}
                subtotal={subtotal}
                tax={tax}
                delivery={delivery}
                total={total}
            />
        </div>
    )
}


export default Cart