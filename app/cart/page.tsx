'use client'
import { useCart } from '@/app/context/cart-context'
import Link from 'next/link';
import { Suspense } from 'react';
export default function CartPage() {
    const { items, total, removeItem, updateQuantity } = useCart();
    
    return (
        <section className="max-w-4xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-6">
                سبد خرید ({items.length})
            </h2>
            <Suspense>
                {items.length === 0 ? (
                    <p>سبد خرید شما خالی است.</p>
                ) : (
                    <ul className="space-y-4">
                        {items.map((item) => (
                            <li key={item.id} className="p-4 border rounded-md flex justify-between items-center">
                                <div>
                                    <h3 className="text-lg font-bold">{item.name}</h3>
                                    <p className="text-sm text-gray-500">{item.price.toLocaleString()} تومان</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <input 
                                        type="number" 
                                        value={item.quantity}
                                        onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                                        className="w-12 border rounded text-center"
                                    />
                                    <button 
                                        onClick={() => removeItem(item.id)}
                                        className="text-red-500 text-sm"
                                    >
                                        حذف
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

            </Suspense>

            <div className="mt-8 border-t pt-4">
                <p className="text-xl">جمع کل: <strong>{total.toLocaleString('fa-IR')} تومان</strong></p>
                <Link href="/checkout" className="w-full" >
                <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md w-full" style={{cursor: 'pointer'}}>
                    تکمیل خرید
                </button>
                </Link>
            </div>
        </section>
    )
}