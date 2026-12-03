import { useState, useEffect } from "react";
import axios from "axios";

import CardList from "../Components/CardList.jsx";
import Basket from "../Components/Basket.jsx";
import Filters from "../Components/Filters.jsx";
// import "../Styles/Home.scss";
import "../Styles/Color.scss";

const Home = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFiltersProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [cart, setCart] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);


    const fetchData = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/products`
            );
            setProducts(response.data);
            setFiltersProducts(response.data);
        } catch (error) {
            console.error("Erreur lors de la récupération des données :", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleFilterCategory = (category) => {
        if (category) {
            const filtered = products.filter(
                (product) => product.category === category
            );
            setFiltersProducts(filtered);
        } else {
            setFiltersProducts(products);
        }
        setSelectedCategory(category);
    };

    if (isLoading) {
        return <div>Chargement</div>
    }

    return(
        <div className="home">
            {isLoading ? (
                <p>Chargement des données...</p>
            ) : (
                <>
                    <Filters
                        products={products}
                        onFilter={handleFilterCategory}
                        selectedCategory={selectedCategory}
                    />
                    <CardList products={filteredProducts} cart={cart} setCart={setCart} />
                    <Basket cart={cart} setCart={setCart} />
                </>
            )}
        </div>
    );
};

export default Home;