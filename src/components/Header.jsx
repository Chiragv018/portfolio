import React, { useState } from 'react';

const Header = ({ theme, toggleTheme }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="header">
            <div className="container">
                <a href="#" className="logo">Portfolio</a>

                <button className="hamburger" onClick={toggleMenu} aria-label="Toggle Menu">
                    <span className={isMenuOpen ? 'open' : ''}></span>
                    <span className={isMenuOpen ? 'open' : ''}></span>
                    <span className={isMenuOpen ? 'open' : ''}></span>
                </button>

                <nav className={isMenuOpen ? 'nav-open' : ''}>
                    <ul>
                        <li><a href="#hero" onClick={closeMenu}>Home</a></li>
                        <li><a href="#about" onClick={closeMenu}>About</a></li>
                        <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
                        <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
                        <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
                        <li>
                            <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
                                {theme === 'dark' ? '☀️' : '🌙'}
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
