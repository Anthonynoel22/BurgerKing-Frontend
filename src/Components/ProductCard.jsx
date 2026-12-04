import { useCart } from "/src/Context/BasketContext.jsx";

import "../Styles/ProductCard.scss";
import "../Styles/Color.scss";

import logo from "../assets/BurgerKing.jpg";
import Button from "../Components/Button.jsx";

const ProductCard = ({ product }) => {
    const { addToCart } = useCart(); // Utiliser le hook pour obtenir la fonction d'ajout au panier

    const onClick = () => {
        addToCart(product);
    };

    return (
        <div className="product-card">
            {product.image ? (
                <img
                    src={product.image}
                    alt={`Photo du ${product.name}`}
                    onError={(e) => (e.target.src = logo)}
                    
                />
            ) : (
                <img src={logo} alt="Image par défaut"  />
            )}
            <h2>{product.name}</h2>
            <p>{product.price}€</p>
            <Button text="Ajouter au panier" type="basket" onClick={onClick} />
        </div>
    );
};

export default ProductCard;
