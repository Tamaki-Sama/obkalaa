'use client'
import { useCart } from '@/app/context/cart-context'

export default function CheckoutPage() {
    const { items, total } = useCart();
    return (
        <section className="max-w-4xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-6">
                تکمیل خرید
            </h2>
            <h3>سبد خرید شما</h3>
            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        <h4>{item.name}</h4>
                        <p>{item.price.toLocaleString()} تومان</p>
                    </li>
                ))}
            </ul>
            <p>جمع کل: {total.toLocaleString()} تومان</p>
            
            
            <form>
                <div><h3>مشخصات ارسال</h3>
                    <label htmlFor="name">نام</label>
                    <input type="text" name="name" id="n" />
                </div>
                <div>
                    <label htmlFor="email">ایمیل</label>
                    <input type="email" name="email" id="e" />
                </div>
                <div>
                    <label htmlFor="phone">تلفن</label>
                    <input type="text" name="phone" id="ph" />
                </div>
                <div>
                    <label htmlFor="address">آدرس</label>
                    <input type="text" name="address" id="a" />
                </div>
                <div>
                    <label htmlFor="zip">کد پستی</label>
                    <input type="text" name="post" id="p" />
                </div>
                <div>
                    <label htmlFor="payment-method">روش پرداخت</label>
                    <select name="payment_method" id="pm">
                        <option value="1">a</option>
                        <option value="2">b</option>
                    </select>
                </div>
            </form>

            <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md w-full" style={{cursor: 'pointer'}}>
                تکمیل خرید
            </button>
        </section>
    )
}