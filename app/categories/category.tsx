export default function Category(category: Category) {
    return (
        <a href={`/search?category=${category.search}`}>
            <div className="item">
                <h3 className="item-title black">{category.name}</h3>
                <img src={category.image ? category.image : '/fail.png'} className="item-image" />
                <h4 className="italic">{category.description}</h4>
            </div>
        </a>
    )
}