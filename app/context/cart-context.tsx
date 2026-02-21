'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface CartContextType {
    items: CartItem[]
    addItem: (item: {id: number, price: number, name: string}) => void
    removeItem: (id: number) => void
    updateQuantity: (id: number, quantity: number) => void
    clearCart: () => void
    total: number
}
  
const CartContext = createContext<CartContextType | undefined>(undefined);
  
export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [items, setItems] = useState<CartItem[]>(() => {
        if (typeof window !== 'undefined') {
            if (JSON.parse(localStorage.getItem('cart')!)) {
                return JSON.parse(localStorage.getItem('cart')!)
            }
        }
        return [];
    })
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(items))
    }, [items])
    const [total, setTotal] = useState(0)

    useEffect(() => {
        setTotal(items.reduce((acc, item) => acc + item.price * item.quantity, 0))
    }, [items])

    const addItem = (newItem: {id: number, price: number, name: string}) => {
        setItems(prev => {
            const existingItem = prev.find(i => i.id === newItem.id);
            if (existingItem) {
                return prev.map(i => i.id === newItem.id 
                    ? { ...i, quantity: i.quantity + 1 } 
                    : i
                );
            }
            return [...prev, { ...newItem, quantity: 1 }];
        });
    }
    
    const removeItem = (id: number) => setItems(items.filter(item => item.id !== id))

    const updateQuantity = (id: number, quantity: number) => {
        setItems(items.map(item => item.id === id ? { ...item, quantity: quantity } : item))
    }

    const clearCart = () => setItems([])

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, total }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within a CartProvider");
    return context;
}