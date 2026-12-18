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
    const [isSignup, setIsSignup] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrorMessage("");
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/user/${isSignup ? "signup" : "login"}`,
                { username: username.trim(), password },



            );
            if (response.data.token) {
                Cookies.set("token", response.data.token, { expires: 7 });

                onClose();
                navigate("/Admin", { replace: true });
            }
        } catch (error) {
            const status = error.response?.status;
            if (status === 401) {
                setErrorMessage("Nom d'utilisateur ou mot de passe incorrect.");
            } else if (status === 400) {
                setErrorMessage(error.response.data.message);
            } else {
                setErrorMessage("Erreur de connexion au serveur.");
            }
            console.log(error);
        }
    };

    const toggleMode = () => {
        setIsSignup(!isSignup);
        setErrorMessage("");
    };

    return (
        <div className="modalStyle">
            <div className="modalContentStyle">
                <h2>{isSignup ? "S'inscrire" : "Se connecter"}</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        placeholder="Username"
                        type="text"
                        autoComplete="username"
                        required
                    />
                    <input
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Mot de passe"
                        type="password"
                        autoComplete={isSignup ? "new-password" : "current-password"}
                        required
                    />
                    {errorMessage ? (
                        <p className="error-message">{errorMessage}</p>
                    ) : null}
                    <Button
                        text={isSignup ? "Créer le compte" : "Se connecter"}
                        type="basket"
                    />
                    <Button text="Annuler" type="basket" onClick={onClose} />
                </form>
                <p>
                    {isSignup ? "Déjà un compte ?" : "Pas de compte ?"}{" "}
                    <span
                        onClick={toggleMode}
                        style={{ cursor: "pointer", textDecoration: "underline" }}
                    >
                        {isSignup ? "Se connecter" : "S'inscrire"}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Login;
