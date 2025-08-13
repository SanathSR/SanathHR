    import React from "react";

    export default function Footer({ company = "Symphoni HR" }) {
    const year = new Date().getFullYear();
    return (
        <footer className="footer">
        <div className="footer-inner">
            <small>© {year} {company}. All rights reserved.</small>
            <nav className="footer-links" aria-label="Footer links">
            <a href="#privacy" onClick={(e)=>e.preventDefault()}>Privacy</a>
            <a href="#terms" onClick={(e)=>e.preventDefault()}>Terms</a>
            <a href="#contact" onClick={(e)=>e.preventDefault()}>Contact</a>
            </nav>
        </div>
        </footer>
    );
    }
