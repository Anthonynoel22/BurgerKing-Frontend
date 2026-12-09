import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider} from "./Context/BasketContext.jsx";
import { useState } from "react";
import Header from "./Components/Header.jsx";
import Home from "./Pages/Home.jsx";
import Footer from "./Components/Footer.jsx";
import Login from "./Pages/Login.jsx";
import Admin from "./Pages/Admin.jsx";
import Order from "./Pages/Order.jsx";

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
                <div className="app-container">
                <Header onOpenLoginModal={handleOpenLoginModal}/>
                
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/admin" element={<Admin/>} />
                    <Route path="/order/:id" element={<Order/>} />
                </Routes>
                {isModalOpen && <Login onClose={handleCloseLoginModal} />}
                <Footer/>
                </div>
            </Router>
        </CartProvider>
    );
};

export default App;