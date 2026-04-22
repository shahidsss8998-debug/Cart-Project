import React, { useState } from 'react'
import Card from './components/Card'
import Cart from './components/Cart'

const App = () => {

  const [cartItems, setCartItems] = useState([])

  const products = [
    {
      image: 'https://burst.shopifycdn.com/photos/wood-leather-watches.jpg?width=1000&format=pjpg&exif=0&iptc=0',
      name: 'Watch',
      price: 1499,
      id: '#7694563051',
      rating: 4.3,
    },
    {
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWxlY3Ryb25pYyUyMHByb2R1Y3RzfGVufDB8fDB8fHww',
      name: 'Head Set',
      price: 1799,
      id: '#4892640234',
      rating: 4.5,
    },
    {
      image: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGVsZWN0cm9uaWMlMjBwcm9kdWN0c3xlbnwwfHwwfHx8MA%3D%3D',
      name: 'DSLR Camera',
      price: 79999,
      id: '#2085538172',
      rating: 4.9,
    },
    {
      image: 'https://images.unsplash.com/photo-1758857087505-957823893209?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTl8fGVsZWN0cm9uaWMlMjBwcm9kdWN0c3xlbnwwfHwwfHx8MA%3D%3D',
      name: 'Buds',
      price: 6899,
      id: '#4721946055',
      rating: 4.4,
    },
  ]

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id)
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1, itemSubtotal: (item.quantity + 1) * item.price }
            : item
        )
      } else {
        return [...prevItems, {
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity: 1,
          rating: product.rating,
          itemSubtotal: product.price
        }]
      }
    })
  }

  const updateQuantity = (id, delta) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + delta)
          return { ...item, quantity: newQuantity, itemSubtotal: newQuantity * item.price }
        }
        return item
      })
    )
  }

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.itemSubtotal, 0)
  }

  const calculateTax = () => {
    return calculateSubtotal() * 0.02
  }

  const calculateDelivery = () => {
    const subtotal = calculateSubtotal()
    return subtotal > 0 && subtotal < 3000 ? 50 : 0
  }

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() + calculateDelivery()
  }

  return (
    <div className='w-full min-h-screen bg-gray-50 text-black px-4 sm:px-10 py-5 no-scrollbar'>

      <h1 className='font-medium py-2'>Shopping Cart</h1>
      <div className='flex flex-col lg:flex-row gap-8'>
        {/* Left Section: Products */}
        <div className='w-full lg:w-1/2 pb-10'>
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            {products.map((elem, idx) => {
              return (
                <Card 
                  key={idx} 
                  product={elem}
                  onAddToCart={addToCart}
                />
              )
            })}
          </div>
        </div>

        {/* Right Section: Cart */}
        <div className='w-full lg:w-1/2 h-auto lg:h-full'>
          <Cart 
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
            subtotal={calculateSubtotal()}
            tax={calculateTax()}
            delivery={calculateDelivery()}
            total={calculateTotal()}
          />
        </div>
      </div>
    </div>
  )
}


export default App