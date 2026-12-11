import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider} from "./Context/BasketContext.jsx";
import { useState } from "react";
import Header from "./Components/Header.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";
import ScrollToTop from "./Components/ScrollToTop.jsx";
import Home from "./Pages/Home.jsx";
import Login from "./Pages/Login.jsx";
import Admin from "./Pages/Admin.jsx";
import Order from "./Pages/Order.jsx";
import Forbidden from "./Pages/Forbidden.jsx";
import NotFound from "./Pages/NotFound.jsx";
import Footer from "./Components/Footer.jsx";

import "./App.css";

const App =() => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const handleOpenLoginModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseLoginModal = () => {
        setIsModalOpen(false);
    };


    return (
            <CartProvider>
            <Router>
                <ScrollToTop/>
                <div className="app-container">
                <Header onOpenLoginModal={handleOpenLoginModal}/>
                
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/admin" element={<ProtectedRoute> <Admin/> </ProtectedRoute>}/>
                    <Route path="/order/:id" element={<Order/>}/>
                    <Route path="/403" element={<Forbidden/>}/>
                    <Route path="*" element={<NotFound/>}/>
                </Routes>
                {isModalOpen && <Login onClose={handleCloseLoginModal}/>}
                <Footer/>
                </div>
            </Router>
        </CartProvider>
    );
};

export default App;