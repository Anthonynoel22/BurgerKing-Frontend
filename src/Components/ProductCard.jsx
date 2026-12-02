import { useCart } from "../Context/BasketContext.jsx";
import logo from "../assets/BurgerKing.jpg";
import Button from "../Components/Button.jsx";
// import "../Styles/ProductsCard.scss";
import "../Styles/Color.scss";

const ProductsCard = ({ product }) => {
    const { addToCard } = useCart(); // Utiliser le hook pour obtenir la fonction d'ajout au panier

    const onClick = () => {
        addToCard(product);
    };

    return (
        <div className="product-card">
            {product.image ? (
                <img
                    src={product.image}
                    alt={`Photo du ${product.name}`}
                    onError={(e) => (e.target.src = logo)}
                    loading="lazy"
                />
            ) : (
                <img src={logo} alt="Image par défaut" loading="lazy" />
            )}
            <h2>{product.name}</h2>
            <p>{product.price}</p>
            <Button text="Ajouter au panier" type="basket" onClick={onClick} />
        </div>
    );
};

export default ProductsCard;



