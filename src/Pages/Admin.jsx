import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import OrderAdmin from "../Components/OrderAdmin.jsx";
import "../Styles/Admin.scss";
import "../Styles/Color.scss";


const Admin = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showCompleteOrders, setShowCompleteOrders] = useState(false);

    const navigate = useNavigate();
    const token = Cookies.get("token");

    useEffect(() => {
        const fetchOrders = async () => {
            setLoading(true);
            try {
                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/orders`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                setOrders(response.data.orders);
                setLoading(false);
            } catch (error) {
                console.log(error.message);
                setLoading(false);
                
            }
        };
        fetchOrders();
    },[token]);
    

    const handleStatusUpdate = async (orderId, newStatus) => {
        setLoading(true);
        try {
            await axios.put(
                `${import.meta.env.VITE_API_URL}/order/${orderId}`,
                { status : newStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            setLoading(false);
            setOrders((prevOrders) => 
                prevOrders.map((order) => 
                    order._id === orderId ? {...order, status: newStatus } : order
                )
            );
        } catch (error) {
            console.log(error.message);
            setLoading(false);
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

    const handleDeleteCompletedOrders = async () => {
        setLoading(true);
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/orders/completed`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setOrders((prevOrders) => 
                prevOrders.filter((order) => order.status !== "Terminée")
            );
        } catch (error) {
            console.error(
                "Erreur lors de la suppression des commandes terminées :",
                error
            );
            setLoading(false);
        }
    };

    if (loading) {
        return <div>Chargement...</div>;
    }

    return (
        <div className="admin">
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

