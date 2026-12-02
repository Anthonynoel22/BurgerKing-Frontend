import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider} from "./Context/BasketContext";
import { useState } from "react";
import Basket from "./Components/Basket.jsx";
import Button from "./Components/Button.jsx";
/* import CardList from "./Components/CardList.jsx";
import Filters from "./Components/Filters.jsx";
import OrderAdmin from "./Components/OrderAdmin.jsx"; */
import ProductsCard from "./Components/ProductCard.jsx";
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
 {/*                    <Route path="/cardlist" element={<CardList/>}/>
                    <Route path="/filters" element={<Filters/>}/>
                    <Route path="/orderadmin" element={<OrderAdmin/>}/> */}
                    <Route path="/productscard" element={<ProductsCard/>}/>
                </Routes>
                
                <Footer/>
                </div>
            </Router>
        </CartProvider>
    );
};

export default App;