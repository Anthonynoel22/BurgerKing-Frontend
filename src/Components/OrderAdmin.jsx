import { FaInfoCircle } from "react-icons/fa";
import "../Styles/OrderAdmin.scss";
import "../Styles/Color.scss";

const OrderAdmin = ({
    type,
    orders,
    handleStatusUpdate,
    nextStatus,
    text,
    handleDeleteCompletedOrders,
    handleGoBackToOrderDetails,
}) => {
    return (
        <div className="order-admin">
            <h1>{`Listes des commandes ${type}`}</h1>
            {orders.length === 0 ? (
                <p className="no-order">{`Aucune commande ${type}.`}</p>
            ) : (
                <ul>
                    {orders.map((order) => (
                        <li
                            key={order._id}
                            className={`order-admin-details ${
                                order.status === "Terminée"
                                    ? "order-done"
                                    : order.status === "Prête à être récupérée"
                                    ? "order-waiting"
                                    : ""
                            }`}
                        >
                            <div className="order-admin-infos">
                                <p>Numéro de commande : {order.orderNumber}</p>
                                <FaInfoCircle
                                    onClick={() =>
                                        handleGoBackToOrderDetails(order._id)
                                    }
                                    className="icon-more-infos"
                                />
                            </div>
                            <p>
                                Status actuel : <span>{order.status}</span>
                            </p>
                            <ul className="order-admin-items">
                                {order.products.map((product, index) => (
                                    <li key={index}>
                                        {product.name} x {product.quantity}
                                    </li>
                                ))}
                            </ul>
                            {order.status !== "Terminée" && (
                                <button
                                    onClick={() =>
                                        handleStatusUpdate(
                                            order._id,
                                            nextStatus,
                                        )
                                    }
                                >
                                    {`Marquer comme ${text}`}
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
            {type === "terminée" && (
                <button
                    onClick={() => handleDeleteCompletedOrders()}
                    className="order-button-delete"
                >
                    Supprimer toutes les commandes terminées
                </button>
            )}
        </div>
    );
};

export default OrderAdmin;
