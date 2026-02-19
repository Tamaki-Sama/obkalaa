export default function Category(category: Category) {
    return (
        <a href={`/search?query=%20&category=${category.search}`} className="block">
            <div className="item">
                <h3 className="item-title black">{category.name}</h3>
                <img 
                    src={category.image ? category.image : '/fail.png'} 
                    className="item-image" 
                    alt={category.name}
                    loading="lazy"
                />
                <h4 className="italic">{category.description}</h4>
            </div>
        </a>
    )
}