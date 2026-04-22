import React from 'react'
import { ChevronsRight } from 'lucide-react'

const CheckoutButton = () => {
  return (
    <div>
        <button className='p-2 w-full mt-2 rounded bg-gray-950 text-white font-medium flex justify-center items-center gap-1.5 hover:bg-gray-900 active:scale-98'>Checkout<ChevronsRight /></button>
    </div>
  )
}

export default CheckoutButton