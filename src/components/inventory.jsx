import React, {useEffect, useLayoutEffect, useRef, useState} from "react";

// To add a tool: drop its icon in public/inventory-icons and add a line here.
// For a logo that is all white or all black, set color so it flips to suit light and dark mode.
const items = [
    { name: "Git", icon: "git.png" },
    { name: "GitHub", icon: "github.png", color: "white" },
    { name: "C", icon: "c.png" },
    { name: "C++", icon: "c++.png" },
    { name: "Java", icon: "181_Java_logo_logos-512.webp" },
    { name: "Python", icon: "python_logo_icon_168886.png" },
    { name: "HTML", icon: "html-logo.png" },
    { name: "CSS", icon: "css-logo.png" },
    { name: "JavaScript", icon: "JavaScript-logo.png" },
    { name: "TypeScript", icon: "typescript.svg" },
    { name: "React", icon: "react.svg" },
    { name: "Next.js", icon: "nextjs.svg" },
    { name: "Tailwind CSS", icon: "tailwindcss.svg" },
    { name: "PostgreSQL", icon: "postgresql.svg" },
    { name: "Vercel", icon: "vercel.svg", color: "black" },
    { name: "EASy68K", icon: "easy68k.png" },
    { name: "Jira", icon: "jira.png" },
    { name: "Confluence", icon: "confluence.jpg" },
    { name: "Visual Studio", icon: "Visual_Studio_Icon_2022.svg.png" },
    { name: "JetBrains", icon: "jetbrains_icon_146158.png" },
    { name: "Microsoft Office", icon: "microsoftoffice.png" },
    { name: "Perforce P4V", icon: "p4v.png" },
    { name: "Unreal Engine", icon: "unreal-engine-icon-md.png", color: "black" },
    { name: "Unity", icon: "unity.png" },
    { name: "Aseprite", icon: "aseprite.svg", color: "black" },
];

// Same offset from the cursor as the tooltips in Tapioca Terrace
const OFFSET = { x: 14, y: 18 };

const Tooltip = ({ name, x, y }) => {
    const ref = useRef(null);

    // Sits below and right of the cursor, flipping to the other side at the screen edge
    useLayoutEffect(() => {
        const { offsetWidth: width, offsetHeight: height } = ref.current;
        let left = x + OFFSET.x;
        let top = y + OFFSET.y;
        if (left + width > document.documentElement.clientWidth) left = x - OFFSET.x - width;
        if (top + height > window.innerHeight) top = y - OFFSET.y - height;
        ref.current.style.transform = `translate(${Math.max(0, left)}px, ${Math.max(0, top)}px)`;
    }, [name, x, y]);

    return <div className="inventory-tooltip" ref={ref} aria-hidden="true">{name}</div>;
};

// Empty slots fill the grid, like a real inventory
const SLOTS = 45;

const InventoryGrid = ({ showTip, hideTip }) => (
    <div className="inventory-container">
        {items.map(({ name, icon, color }) => {
            const showAtPointer = (e) => showTip({ name, x: e.clientX, y: e.clientY });
            return (
                // Mouse: follows the cursor. Touch: opens on tap. Keyboard: opens on focus.
                <span className="inventory-slot" key={name} tabIndex={0}
                      onPointerMove={(e) => e.pointerType === "mouse" && showAtPointer(e)}
                      onPointerLeave={hideTip}
                      onClick={showAtPointer}
                      onFocus={(e) => {
                          if (!e.currentTarget.matches(":focus-visible")) return;
                          const box = e.currentTarget.getBoundingClientRect();
                          showTip({ name, x: box.left + box.width / 2, y: box.top + box.height / 2 });
                      }}
                      onBlur={hideTip}>
                    <img className={`inventory-icon${color ? ` inventory-icon-${color}` : ""}`}
                         src={`/inventory-icons/${icon}`} alt={name}/>
                </span>
            );
        })}
        {Array.from({ length: Math.max(0, SLOTS - items.length) }, (_, i) => (
            <span className="inventory-slot inventory-slot-empty" key={i} aria-hidden="true"/>
        ))}
    </div>
);

export const Inventory = () => {
    const [tip, setTip] = useState(null);
    const hideTip = () => setTip(null);

    // A tapped label closes when you scroll or tap somewhere else
    useEffect(() => {
        const onPointerDown = (e) => e.pointerType !== "mouse" && setTip(null);
        const onScroll = () => setTip(null);
        window.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("pointerdown", onPointerDown);
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    return (
        <>
            <InventoryGrid showTip={setTip} hideTip={hideTip}/>
            {tip && <Tooltip {...tip}/>}
        </>
    );
};
