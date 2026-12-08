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
    }

}
