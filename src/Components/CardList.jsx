import ProductCard from "../Components/ProductCard.jsx";
import "../Styles/CardList.scss";
import "../Styles/Color.scss";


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
