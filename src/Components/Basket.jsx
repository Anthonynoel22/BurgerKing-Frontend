import axios from "axios";
import { useNavigate } from "react-router-dom";

//Import du context
import { useCart } from "../Context/BasketContext.jsx";

import { FiMinusCircle, FiPlusCircle } from "react-icons/fi";

//Import du composant button
import Button from "../Components/Button.jsx";
import "../Styles/Basket.scss";
import "../Styles/Color.scss";

const Basket = () => {
    const { cart, removeFromCart, addToCart, clearCart } = useCart(); // Utiliser le hook pour obtenir le panier et les fonctions de mise à jour

    const navigate = useNavigate();

    const totalAmount = cart.reduce((total, product) => {
        return total + Number(product.price) * product.quantity;
    }, 0);

    const handleClearBasket = () => {
        clearCart();
    };

    const handleOrderSubmit = async () => {
        const orderData = {
            products: cart,
            totalAmount,
            status: "En cours de préparation",
        };

        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/order`,
                orderData,
            );
            clearCart();
            navigate(`/order/${response.data.order._id}`);
        } catch (error) {
            console.error(
                "Erreur lors de la validation de la commande :",
                error,
            );
        }
    };

    return (
        <div className="basket">
            {cart.length > 0 ? (
                <div className="sticky-basket">
                    <h1>Votre panier </h1>
                    <div>
                        {cart.map((product, index) => (
                            <div key={index} className=" basket-item ">
                                <div className="info-title-product">
                                    <img src={product.image} loading="lazy" />
                                    <p>{product.name}</p>
                                </div>
                                <div className="price-container">
                                    <FiMinusCircle
                                        onClick={() => removeFromCart(product)}
                                        className="icon-minus"
                                    />
                                    <span>{product.quantity}</span>
                                    <FiPlusCircle
                                        onClick={() => addToCart(product)}
                                        className="icon-plus"
                                    />
                                    <span className="price">
                                        {(
                                            Number(product.price) *
                                            product.quantity
                                        )
                                            .toFixed(2)
                                            .replace(".", ",") + " €"}
                                    </span>
                                </div>
                            </div>
                        ))}
                        <div className="basket-total">
                            <span>
                                Total :{" "}
                                {totalAmount.toFixed(2).replace(".", ",")} €
                            </span>
                            <Button
                                onClick={handleOrderSubmit}
                                type="validation"
                                text="Valider ma commande"
                            />
                            <Button
                                onClick={handleClearBasket}
                                type="clear"
                                text="Annuler ma commande"
                            />
                        </div>
                    </div>
                </div>
            ) : (
                <div className="sticky-basket">
                    <h1>Votre panier </h1>
                    <span className="empty-basket">
                        Ajouter des produits à votre panier
                    </span>
                </div>
            )}
        </div>
    );
};

export default Basket;
