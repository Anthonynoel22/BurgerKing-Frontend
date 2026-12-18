import "../Styles/Forbidden.scss";

function Forbidden( {onOpenLoginModal }) {
    return (
        <div className="forbidden-main">
            <h1>403</h1>
            <h2>Page interdite</h2>
            <p>
                L'accès à cette page est interdite <br />
                Connecter vous pour il accéder
            </p>
            <button type="button" onClick={onOpenLoginModal}>Se connecter</button>
        </div>
    );
}

export default Forbidden