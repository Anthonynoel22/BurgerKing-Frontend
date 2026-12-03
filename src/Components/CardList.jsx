import ProductCard from "../Components/ProductCard.jsx";


const CardList = ({ products }) => {
    return (
        <div className="card-list">
            {products.map((product, index) => (
                <ProductCard product={product} key={index} />
            ))}
        </div>
    );
};

export default CardList;
