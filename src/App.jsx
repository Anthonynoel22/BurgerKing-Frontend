import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider} from "./Context/BasketContext";
import { useState } from "react";
import Basket from "./Components/Basket.jsx";
import Button from "./Components/Button.jsx";
import Header from "./Components/Header.jsx";
import Footer from "./Components/Footer.jsx";
/* import Login from "./Pages/Login.jsx";
import Home from "./Pages/Home.jsx";
import Admin from "./Pages/Admin.jsx";
import Order from "./Pages/Order.jsx"; */

import "./App.css";

const App =() => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const handleOpenLoginModal = () => {
        setIsModalOpen(true);
    };


    return (
            <CartProvider>
            <Router>
                <div className="app-container">
                <Header onOpenLoginModal={handleOpenLoginModal}/>
                
                <Routes>
                    <Route path="/basket" element={<Basket/>}/>
                    <Route path="/button" element={<Button/>}/>
                </Routes>
                
                <Footer/>
                </div>
            </Router>
        </CartProvider>
    );
};

export default App;