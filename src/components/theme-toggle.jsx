import React, {useState} from "react";
import {flushSync} from "react-dom";
import {reducedMotion} from "./motion.js";

// 11x11 pixel icons, one string per row
const SUN = [
    "     #     ",
    " #   #   # ",
    "  #     #  ",
    "    ###    ",
    "   #####   ",
    "## ##### ##",
    "   #####   ",
    "    ###    ",
    "  #     #  ",
    " #   #   # ",
    "     #     ",
];
const MOON = [
    "    ###    ",
    "  ###      ",
    " ###       ",
    " ###       ",
    "####       ",
    "####       ",
    "####      #",
    " ####    ##",
    " ######### ",
    "  #######  ",
    "    ###    ",
];

const PixelIcon = ({ rows }) => (
    <svg viewBox="0 0 11 11" width="22" height="22" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
        {rows.flatMap((row, y) => [...row].map((cell, x) =>
            cell === "#" && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1"/>))}
    </svg>
);

// index.html sets the starting theme before the page draws, so it never flashes
export const ThemeToggle = () => {
    const [theme, setTheme] = useState(document.documentElement.dataset.theme || "dark");
    const next = theme === "dark" ? "light" : "dark";

    const change = () => {
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem("theme", next); } catch { /* storage is blocked, so just don't remember it */ }
        setTheme(next);
    };

    // The whole page fades to the new colors
    const toggle = () => {
        if (!document.startViewTransition || reducedMotion()) {
            change();
            return;
        }
        const root = document.documentElement;
        root.classList.add("theme-switching");
        document.startViewTransition(() => flushSync(change))
            .finished.finally(() => root.classList.remove("theme-switching"));
    };

    return (
        <button type="button" className="theme-toggle" onClick={toggle}
                aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
            <PixelIcon rows={theme === "dark" ? SUN : MOON}/>
        </button>
    );
};
