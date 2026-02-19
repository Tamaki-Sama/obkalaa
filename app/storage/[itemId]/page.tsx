export default async function Page(props: PageProps<'/storage/[itemId]'>) {
    const { itemId } = await props.params
    const { data } = await import('@/app/items.json')
    const item = data.find(v => v.search == itemId)
    if (!item) return <section>couldn't find item: {itemId}</section>
    return (
        <section>
            <Info item={item} />
        </section>
    )
}
function Info({item}:{item: Item}) {
    return (
        <div className="info">
            <h2>{item.name}</h2><h4>({item.categories.map(c => c)})</h4>
            <h4>{item.description}</h4>
        </div>
    )
}