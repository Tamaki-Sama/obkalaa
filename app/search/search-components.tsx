'use server'
import { SearchParams } from 'next/dist/server/request/search-params'
export const SearchItem = async ({ i } : { i: Item }) => (
    <a href={`/storage/${i.search}`} className="block">
        <div className="item">
            <h3 className="item-title">{i.name}</h3>
            {i.images && i.images.length > 0 ? (
                <div className="grid grid-cols-1 gap-2">
                    {i.images.map((src, idx) => src && (
                        <img 
                            key={idx}
                            src={src} 
                            alt={`${i.name} - Image ${idx + 1}`}
                            className="item-image"
                            loading="lazy"
                        />
                    ))}
                </div>
            ) : null}
            <h4 className="mt-2">{i.description}</h4>
            <h4 className={`mt-2 ${i.available ? 'text-success' : 'text-warning'}`}>
                {i.available ? `موجود (${i.available})` : 'ناموجود'}
            </h4>
            <h5>{i.price.toLocaleString('fa-IR')}تومان</h5>
        </div>
    </a>
)
export const Search = async ({ searchParams } : { searchParams: SearchParams }) => {
    const { data }: { data: Item[] } = await import('@/app/items.json')!
    const searchParamsResolved = await searchParams
    const query = searchParamsResolved.query as string | undefined
    const category = searchParamsResolved.category as string | undefined
    const sort = searchParamsResolved.sort as string | undefined
    let filteredData = data.filter(d => {
        const matchesQuery = !query || query=='' || (d.name.toLowerCase().includes(query.toLowerCase()))
        const matchesCategory = !category || d.categories.includes(category)
        const avail = !searchParamsResolved.availabe || d.available
        return matchesQuery && matchesCategory && avail
    })
    if (sort == 'name') {
        filteredData = filteredData//.sort((a, b) => a-b )
    }
    if (sort == 'price') {
        filteredData = filteredData.sort((a,b) => b.price-a.price)
    }
    if (searchParamsResolved.a_d == 'deascend') {
        filteredData.reverse()
    }
    return (
        <div className="mt-8">
            <h3 className="mb-4">
                Results for: <span className="font-semibold">{query}</span>
                {category && <span className="text-sm font-normal"> in {category}</span>}
                {filteredData.length > 0 && (
                    <span className="text-sm font-normal"> ({filteredData.length} items)</span>
                )}
            </h3>
            {filteredData.length === 0 ? (
                <p className="text-center text-gray-500 mt-8">No items found matching your search.</p>
            ) : (
                <div className="item-list">
                    {filteredData.map(d => <SearchItem i={d} key={d.id} />)}
                </div>
            )}
        </div>
    )
}