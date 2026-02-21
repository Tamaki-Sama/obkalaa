'use client'
import { useCart } from "./cart-context"

export default function AddToCart({ item } : { item: {id: number, price: number, name: string} }) {
    const { addItem, items, updateQuantity } = useCart()
    function handleAdd() {
        console.log('adding')
        addItem(item)
    }
    const pre = items.find(cI => cI.id == item.id)
    if (pre && pre?.quantity > 0) {
        return (<>
            <input 
                type="number" 
                value={pre.quantity}
                onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                className="w-12 border rounded text-center"
            /> <button
                className='mt-4 bg-red-600 text-white px-6 py-2 rounded-md'
                onClick={(e) => updateQuantity(item.id, 0)}
            >X</button> </>
        )
    }
    if (!pre) {
        return (
            <button 
                className='mt-4 bg-blue-600 text-white px-6 py-2 rounded-md w-full'
                style={{cursor: 'pointer'}}
                onClick={() => {handleAdd()}}
            >افزودن به سبد خرید</button>
        )
    }
}