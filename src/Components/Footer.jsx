import "../Styles/Footer.scss";
import "../Styles/Color.scss";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
    return (
        <div className="footer">
            <h1>
                Développée par{" "}
                <a href="https://github.com/Anthonynoel22" target="_blank">
                    Anthony NOEL KIRUPARAJAH
                    <FaGithub className="icon-github" />
                </a>
            </h1>
        </div>
    );
};

export default Footer;
