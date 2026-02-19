'use server'
import { SearchParams } from 'next/dist/server/request/search-params'
export const SearchItem = async ({ i } : { i: Item }) => (
    <a href={`/storage/${i.search}`}>
        <div className="item">
            <h3>{i.name}</h3>
            {i.images ?  i.images.map(src => src && <img src={src} alt="" />) : <div/>}
            <h4>{i.description}</h4>
            <h4>{i.available ? `موجود (${i.available})` : 'ناموجود'}</h4>
        </div>
    </a>
)
export const Search = async ({ searchParams } : { searchParams: SearchParams }) => {
    const { data }: { data: Item[] } = await import('@/app/items.json')!
    const query = (await searchParams).query! as string
    const category = (await searchParams).category! as string
    return (
        <>
            results for: {query} <br />
            {data.filter(d => d.name.match(query) && ( d.categories.includes(category) || !category )).map(d => <SearchItem i={d} key={d.id} />)}
        </>
)}