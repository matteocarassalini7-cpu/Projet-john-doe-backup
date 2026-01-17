import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Nav() { 
    const [menuOpen, setMenuOpen] = useState(false)

    function toggleMenu() {
        setMenuOpen((prev)=> !prev);
    }
    function closeMenu() {
        setMenuOpen (false);
    }
    const linkClass = ({ isActive }) =>
        `nav__link ${isActive ? " nav__link--active" : ""}`;
    return (
    <header className="header">
        <div className="container header__content">
            <NavLink className="logo" to="/" onClick={closeMenu}>JOHN DOE</NavLink>
            <button className="burger" type="button" aria-label="Ouvrir le menu" 
            aria-controls="main-nav" aria-expanded={menuOpen} onClick={toggleMenu}>
                <span className="burger__line"></span>
                <span className="burger__line"></span>
                <span className="burger__line"></span>
            </button>
            <nav className={`nav ${menuOpen ? "nav--open" : ""}`} id="main-nav">
                <NavLink end className={linkClass} to="/" onClick={closeMenu}>HOME</NavLink>
                <NavLink className={linkClass} to="/services" onClick={closeMenu}>SERVICES</NavLink>
                <NavLink className={linkClass} to="/portofolio" onClick={closeMenu}>PORTFOLIO</NavLink>
                <NavLink className={linkClass} to="/contact" onClick={closeMenu}>CONTACT</NavLink>
                <NavLink className={linkClass} to="/mentions-legales" onClick={closeMenu}>MENTIONS LEGALES</NavLink>
            </nav>
        </div>
    </header>
    );
}
