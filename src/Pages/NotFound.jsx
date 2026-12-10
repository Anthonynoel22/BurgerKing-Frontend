import { Link } from "react-router-dom";
import "../Styles/NotFound.scss";

function NotFound() {
    return(
        <div className="notfound-main">
            <h1>404</h1>
            <h2>Page Non Trouvée</h2>
            <p>La page que vous recherchez n'existe pas</p>
            <Link to="/"> Retour à l'accueil</Link>
        </div>
    );
}

export default NotFound;