import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import OrderAdmin from "../Components/OrderAdmin.jsx";
import "../Styles/Admin.scss";
import "../Styles/Color.scss";

const Admin = () => {
    const [orders, setOrders] = useState([]);
    const [initialLoading, setInitialLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [showCompleteOrders, setShowCompleteOrders] = useState(false);

    const navigate = useNavigate();
    const token = Cookies.get("token");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/orders`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                setOrders(response.data.orders);
            } catch (error) {
                console.log(error.message);
            } finally {
                setInitialLoading(false);
            }
        };
        fetchOrders();
    }, [token]);

    const handleStatusUpdate = async (orderId, newStatus) => {
        setActionLoading(true);
        try {
            await axios.put(
                `${import.meta.env.VITE_API_URL}/order/${orderId}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setOrders((prevOrders) =>
                prevOrders.map((order) =>
                    order._id === orderId ? { ...order, status: newStatus } : order
                )
            );
        } catch (error) {
            console.log(error.message);
        } finally {
            setActionLoading(false);
        }
    };

    const handleDeleteCompletedOrders = async () => {
        setActionLoading(true);
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/orders/completed`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setOrders((prevOrders) =>
                prevOrders.filter((order) => order.status !== "Terminée")
            );
        } catch (error) {
            console.error(
                "Erreur lors de la suppression des commandes terminées :",
                error
            );
        } finally {
            setActionLoading(false);
        }
    };

    const handleGoBackToOrderDetails = (orderId) => {
        navigate(`/order/${orderId}`);
    };

    const orderInpreparation = orders.filter(
        (order) => order.status === "En cours de préparation"
    );
    const ordersOnWaiting = orders.filter(
        (order) => order.status === "Prête à être récupérée"
    );
    const ordersFinished = orders.filter((order) => order.status === "Terminée");

    if (initialLoading) {
        return <div>Chargement...</div>;
    }

    return (
        <div className="admin">
            {actionLoading && <p>Mise à jour en cours...</p>}

            <OrderAdmin
                type="en cours de préparation"
                text="prête"
                nextStatus="Prête à être récupérée"
                orders={orderInpreparation}
                handleStatusUpdate={handleStatusUpdate}
                handleGoBackToOrderDetails={handleGoBackToOrderDetails}
            />
            <OrderAdmin
                type="prête à être récupérée"
                text="terminée"
                nextStatus="Terminée"
                orders={ordersOnWaiting}
                handleStatusUpdate={handleStatusUpdate}
                handleGoBackToOrderDetails={handleGoBackToOrderDetails}
            />
            <button
                className="order-button-finish"
                onClick={() => setShowCompleteOrders(!showCompleteOrders)}
            >
                {showCompleteOrders
                    ? "Masquer les commandes terminées"
                    : "Afficher les commandes terminées"}
            </button>
            {showCompleteOrders && (
                <OrderAdmin
                    type="terminée"
                    orders={ordersFinished}
                    handleDeleteCompletedOrders={handleDeleteCompletedOrders}
                    handleGoBackToOrderDetails={handleGoBackToOrderDetails}
                />
            )}
        </div>
    );
};

export default Admin;