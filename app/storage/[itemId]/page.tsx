import AddToCart from '@/app/context/add-to-cart-btn'
import { Suspense } from 'react'
export default async function Page({
    params
}: {
    params: Promise<{ itemId: string }>
}) {
    const { itemId } = await params
    const { data } = await import('@/app/items.json')
    const item = data.find(v => v.search == itemId)
    if (!item) {
        return (
            <section className="max-w-4xl mx-auto">
                <div className="info">
                    <h2 className="text-error">Item not found</h2>
                    <p>Couldn't find item: {itemId}</p>
                </div>
            </section>
        )
    }
    return (
        <section className="max-w-4xl mx-auto">
            <Info item={item} />
        </section>
    )
}
function Info({item}:{item: Item}) {
    return (
        <div className="info">
            <h2>{item.name}</h2>
            <div className="flex flex-wrap gap-2 mb-4">
                {item.categories.map((c, idx) => (
                    <span 
                        key={idx}
                        className="px-3 py-1 bg-surface-100 rounded-md text-sm"
                    >
                        {c}
                    </span>
                ))}
            </div>
            <h4 className="" style={{color: 'red'}}>{item.price.toLocaleString('fa-IR')}</h4>
            {item.images && item.images.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    {item.images.map((src, idx) => src && (
                        <img 
                            key={idx}
                            src={src} 
                            alt={`${item.name} - Image ${idx + 1}`}
                            className="item-image rounded-lg"
                            loading="lazy"
                        />
                    ))}
                </div>
            )}
            <h4 className="mb-4">{item.description}</h4>
            <div className="mt-6">
                <h4 className={item.available ? 'text-success' : 'text-warning'}>
                    {item.available ? `موجود (${item.available})` : 'ناموجود'}
                </h4>
                <Suspense>
                    {item.available && <AddToCart item={{id: item.id, price: item.price, name: item.name}}/>}
                </Suspense>
                
            </div>
        </div>
    )
}