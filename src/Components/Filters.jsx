import "../Styles/Filters.scss";
import "../Styles/Color.scss";

const Filters = ({ products, onFilter, selectedCategory }) => {
     // extraction de toutes les catégories des produits, élimine les doublons à l'aide de Set, puis les transforme en un tableau de catégories uniques
    const uniqueCategories = [
        ...new Set(products.map((product) => product.category)),
    ];

    return(
        <div className="filters">
            <div className="stycky-categories">
                {uniqueCategories.map((category, index) => {
                    <div
                        className="category"
                        key={index}
                        onClick={() => onFilter(category)}
                        style={{
                            backgroundColor:
                                category === selectedCategory
                                ? "var(--green)"
                                : "var(--redwine)",
                        }}
                    >
                        <p>{category}</p>
                    </div>
                })}
                <div onClick={() => onFilter(null)} className="category">
                    <p>Tout afficher</p>
                </div>
            </div>
        </div>
    );
};

export default Filters

