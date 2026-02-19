import Category from './category'
import { Suspense } from 'react'
export default async function Page({}){
    'use cache'
    const {categories}: {categories: Category[]} = await import('@/app/categories.json')
    return (
        <section className='max-w-6xl mx-auto'>
            <h2 className="mb-6">Browse Categories</h2>
            <div className='item-list'>
                <Suspense>
                    {categories.map(c => (
                        <Category 
                            key={c.id} 
                            id={c.id} 
                            name={c.name} 
                            description={c.description} 
                            search={c.search} 
                        />
                    ))}
                </Suspense>
            </div>
        </section>
    )
}