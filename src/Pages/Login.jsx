import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Button from "../Components/Button.jsx";
import Cookies from "js-cookie";

import "../Styles/Color.scss";
import "../Styles/Login.scss";

const Login = ({ onClose }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/user/login`,
                {
                    username: username,
                    password: password,
                },
            );
            if (response.data.token) {
                Cookies.set("token", response.data.token, { expires: 7 });
                navigate("/Admin", { replace: true });
                onClose();
            }
        } catch (error) {
            if (error.response.status === 401) {
                setErrorMessage("Email ou mot de passe incorrect.");
            }
            console.log(error.message);
        }
    };

    return (
        <div className="modalStyle">
            <div className="modalContentStyle">
                <h2>Se connecter</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        onChange={(event) => setUsername(event.target.value)}
                        placeholder="Username"
                        type="username"
                        required
                    />
                    <input
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Mot de passe"
                        type="password"
                        required
                    />
                    {errorMessage ? (
                        <p className="error-message">{errorMessage}</p>
                    ) : null}
                    <Button text="Se connecter" type="basket" />
                    <Button text="Annuler" type="basket" onClick={onClose} />
                </form>
            </div>
        </div>
    );
};

export default Login;
