'use client'
import { useCart } from "./cart-context"

export default function AddToCart({ item } : { item: {id: number, price: number, name: string} }) {
    const { addItem } = useCart()
    function handleAdd() {
        console.log('adding')
        addItem(item)
    }
    return (
        <button 
            className='mt-4 bg-blue-600 text-white px-6 py-2 rounded-md w-full'
            style={{cursor: 'pointer'}}
            onClick={() => {handleAdd()}}
        >افزودن به سبد خرید</button>
    )
}