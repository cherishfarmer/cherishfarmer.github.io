import React from "react";
import {socialLinks} from "./social-links.js";

export const Footer = () => {
    return (
        <footer className="footer">
            <span>© {new Date().getFullYear()} Cherish Farmer</span>
            <div className="footer-links">
                {socialLinks.map(({ name, icon, href }) => (
                    <a key={name} href={href} aria-label={name} title={name}>
                        <i className={`fa ${icon}`} aria-hidden="true"></i>
                    </a>
                ))}
            </div>
        </footer>
    )
}
