import React, {useEffect, useState} from "react";
import {reducedMotion} from "./motion.js";

// Types its text out once. The full text is always laid out, so nothing moves while it types.
export const Typed = ({ text }) => {
    const [count, setCount] = useState(() => reducedMotion() ? text.length : 0);

    useEffect(() => {
        if (count >= text.length) return;
        const timer = setTimeout(() => setCount(count + 1), 70);
        return () => clearTimeout(timer);
    }, [count, text]);

    return (
        <>
            <span className="visually-hidden">{text}</span>
            <span aria-hidden="true">
                {text.slice(0, count)}<span className="caret"/><span className="untyped">{text.slice(count)}</span>
            </span>
        </>
    );
};
