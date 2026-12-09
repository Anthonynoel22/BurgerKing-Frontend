import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Cookies from "js-cookie";

import "../Styles/Order.scss";
import "../Styles/Color.scss";

import Button from "../Components/Button";
import { useNavigate } from "react-router-dom";

const Order = () => {
    const token = Cookies.get("token");
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    const handleBackToHome = () => {
        navigate("/");
    };

    const handleBackToAdmin = () => {
        navigate("/admin");
    };

useEffect(() => {
    if (!id) {
        setLoading(false);
        return;
    }
    const fetchOrder = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/order/${id}`,
            );
            setOrder(response.data.order);
        } catch (error) {
            console.log(error.message);
        } finally {
            setLoading(false);
        }
    };

    fetchOrder();
}, [id]);

if (loading) {
    return <div>Chargement...</div>;
}

if (!order) {
    return <div>Commande introuvable.</div>;
}

    return (
        <div className="order">
            <h1>Merci pour votre commande !</h1>
            <div className="order-container">
                <p className="order-title">Détails de la commande</p>
                <p className="order-details">
                    <span>Numéro de commande :</span> {order.orderNumber}
                </p>
                <p className="order-details">
                    <span>Status :</span> {order.status}
                </p>
                <p className="order-details">
                    <span>Produits :</span>
                </p>
                <ul>
                    {order.products.map((product, index) => (
                        <li key={index} className="order-product">
                            <p>
                                {product.name} <span>x</span> {product.quantity}
                            </p>
                            <p>
                                Prix : {""}
                                {product.price} €
                            </p>
                        </li>
                    ))}
                </ul>
                <p className="order-details">
                    <span>Total :</span>{" "}
                    {order.totalAmount.toFixed(2).replace(".", ",")} €
                </p>
                <p className="order-message">
                    Votre commande est en cours de préparation, venez la
                    récupérer au comptoir à l’appel de votre numéro par nos
                    équipes.
                </p>
                <Button
                    text={
                        token
                            ? "Retourner à la page administrateur"
                            : "Retourner à la page d'accueil"
                    }
                    type="basket"
                    onClick={token ? handleBackToAdmin : handleBackToHome}
                />
            </div>
        </div>
    );
};

export default Order;
