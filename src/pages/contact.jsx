import React from "react";
import {socialLinks} from "../components/social-links.js";

export const Contact = () => {
    return (
        <>
            <h1>Contact</h1>
            <section className="split">
                <div>
                    <p className="lead">I would love for you to reach out!</p>
                    <ul className="contact-list">
                        {socialLinks.map(({ name, icon, href, text }) => (
                            <li key={name}>
                                <a href={href}>
                                    <i className={`fa ${icon}`} aria-hidden="true"></i>
                                    <span><strong>{name}</strong>{text}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <img className="photo" src="/media/mycat.jpg" alt="My cat"/>
            </section>
        </>
    )
}
