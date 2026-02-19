import Category from './category'
import { Suspense } from 'react'
export default async function Page({}){
    'use cache'
    const {categories}: {categories: Category[]} = await import('@/app/categories.json')
    return (
        <section className='item-list flex justify-between gap-2 flex-col'>
            <Suspense>
                {categories.map(c => <Category key={c.id} id={c.id} name={c.name} description={c.description} search={c.search} />)}
            </Suspense>
        </section>
    )
}