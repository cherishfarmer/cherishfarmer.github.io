import React, {useEffect, useRef} from "react";
import {Link, NavLink, useLocation} from "react-router";
import {ThemeToggle} from "./theme-toggle.jsx";

const pages = [
    { name: "About", to: "/about-me" },
    { name: "Experience", to: "/experience" },
    { name: "Projects", to: "/projects" },
    { name: "Artwork", to: "/art-main" },
    { name: "Contact", to: "/contact" },
];

export const Navbar = () => {
    const links = useRef(null);
    const marker = useRef(null);
    const { pathname } = useLocation();

    // Slides the underline to a link, or hides it when there isn't one
    const moveMarker = (link) => {
        const { style } = marker.current;
        style.opacity = link ? 1 : 0;
        if (!link) return;
        style.width = `${link.offsetWidth}px`;
        style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop + link.offsetHeight - 3}px)`;
    };
    const rest = () => moveMarker(links.current?.querySelector(".active"));

    // Goes back under the current page, including after a resize or once fonts load
    useEffect(() => {
        rest();
        const observer = new ResizeObserver(rest);
        observer.observe(links.current);
        document.fonts.ready.then(rest);
        return () => observer.disconnect();
    }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps -- rest only reads refs

    const follow = { onPointerEnter: (e) => moveMarker(e.currentTarget), onFocus: (e) => moveMarker(e.currentTarget) };

    return (
        <header className="navbar">
            <nav className="navbar-inner">
                <Link className="title" to="/">
                    Cherish Farmer ♡
                </Link>
                <div className="navbar-options" ref={links} onPointerLeave={rest} onBlur={rest}>
                    {pages.map(({ name, to }) => (
                        <NavLink key={to} to={to} {...follow}>{name}</NavLink>
                    ))}
                    <a href="/Cherish_Farmer_Resume.pdf" {...follow}>Resume</a>
                    <span className="nav-marker" ref={marker} aria-hidden="true"/>
                </div>
                <ThemeToggle/>
            </nav>
        </header>
    )
}
