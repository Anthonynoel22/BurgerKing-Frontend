import { Link } from "react-router-dom";
import "../Styles/Forbidden.scss";

function Forbidden() {
    return (
        <div className="forbidden-main">
            <h1>403</h1>
            <h2>Page interdite</h2>
            <p>L'acceès à cette page est interdit</p>
            <Link to="/">Retour à l'accueil</Link>
        </div>
    );
}

export default Forbidden