import Form from 'next/form'
import { Search } from './search-components'
import { SearchParams } from "next/dist/server/request/search-params";
import { Suspense } from 'react'
export default async function Page({ searchParams } : { searchParams: SearchParams }) {
    const { categories } = await import('@/app/categories.json')
    return (
        <section className='max-w-6xl mx-auto'>
            <div className='item-list'>
                <Form action='search' className="mb-8">
                    <h2 className="mb-4">Search between items</h2>
                    <label htmlFor="query">Search query:</label>
                    <input 
                        name="query" 
                        id="query"
                        className='white-input' 
                        placeholder="Enter search term..."
                    />
                    <label htmlFor="category">Category:</label>
                    <select name="category" id="category">
                        <option value="">All Categories</option>
                        <Suspense>
                            {categories.map(c => (
                                <option key={`${c.id}`} value={c.search}>
                                    {c.name}
                                </option>
                            ))}
                        </Suspense>
                    </select>
                    <button type='submit' className="w-full md:w-auto">Search</button>
                </Form>
                <Suspense>
                    <Search searchParams={searchParams} />
                </Suspense>
            </div>
        </section>
    )
}

