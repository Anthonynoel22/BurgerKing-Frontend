import { useState, useEffect } from "react";
import "../Styles/ThemeToggle.scss";

const getInitialTheme = () => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark").matches
    ? "dark"
    : "light";
};

const ThemeToggle = () => {
    const [theme, setTheme] = useState(getInitialTheme);

    useEffect (() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => 
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    
    return (
        <button
            type="buutton"
            className={`theme-toggle ${theme}`}
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
            title={theme === "light" ? "Mode sombre" : "Mode clair"}
        >
            <span className="theme-toggle-icon">
                {theme === "light" ? "☀️" : "🌙"}
            </span>
        </button>
    );
};

export default ThemeToggle;