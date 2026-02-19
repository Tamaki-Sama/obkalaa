import Form from 'next/form'
import { Search } from './search-components'
import { SearchParams } from "next/dist/server/request/search-params";
import { Suspense } from 'react'
export default async function Page({ searchParams } : { searchParams: SearchParams }) {
    const { categories } = await import('@/app/categories.json')
    return (
        
        <section className='item-list flex justify-between gap-2 flex-col'>
            <Form action='search'>
                search between items <br />
                <input name="query" className='white-input' /> <br />
                <select name="category" id="f">
                        <Suspense>{categories.map(c => <option key={`${c.id}`} value={c.search} label={c.name} />)}</Suspense>
                </select> <br />
                <button type='submit'>search</button>
            </Form>
            <Suspense>
                <Search searchParams={searchParams} />
            </Suspense>
            
        </section>
    )
}

