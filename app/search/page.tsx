import Form from 'next/form'
import { Search } from './search-components'
import { SearchParams } from "next/dist/server/request/search-params";
import { Suspense } from 'react'
export default async function Page({ searchParams } : { searchParams: SearchParams }) {
    
    return (
        <section className='max-w-6xl mx-auto'>
            <div className='item-list'>
                <Suspense>
                    <SearchForm searchParams={searchParams} />
                </Suspense>
                <Suspense>
                    <Search searchParams={searchParams} />
                </Suspense>
            </div>
        </section>
    )
}

async function SearchForm({ searchParams } : { searchParams: SearchParams }) {
    const { categories } = await import('@/app/categories.json')
    const searchParamsResolved = await searchParams
    const query = searchParamsResolved.query as string | undefined
    const category = searchParamsResolved.category as string | undefined
    const sort = searchParamsResolved.sort as string | undefined
    return (
        <Form action='search' className="mb-8">
            <h2 className="mb-4">جستجو بین محصولات</h2>
            <label htmlFor="query">متن جستجو:</label>
            <input 
                name="query" 
                id="query"
                defaultValue={query}
                className='white-input' 
                placeholder="Enter search term..."
            />
            <label htmlFor="category">دسته بندی:</label>
            <select name="category" id="category" defaultValue={category}>
                <option value="">All Categories</option>
                <Suspense>
                    {categories.map(c => (
                        <option key={`${c.id}`} value={c.search}>
                            {c.name}
                        </option>
                    ))}
                </Suspense>
            </select>
            <label htmlFor="range">محدوده قیمت</label>
            _________________________ <br />
            <label htmlFor="available">فقط موجود<input type="checkbox" name="available" id="available" className='inline' defaultValue={searchParamsResolved.availabe} /></label>
            <button type='submit' className="w-full md:w-auto">جستجو</button>
            <label htmlFor="sort">مرتب سازی بر اساس:</label>
            <select name="sort" id="sort" defaultValue={sort}>
                <option value="default"> </option>
                <option value="name">نام</option>
                <option value="price">قیمت</option>
            </select>
            <select name="a_d" id="a_d" defaultValue={searchParamsResolved.a_d}>
                <option value="ascend">صعودی</option>
                <option value="deascend">نزولی</option>
            </select>
        </Form>
    )
}