import {useState} from "react";
import {flushSync} from "react-dom";
import {reducedMotion, revealAll} from "./motion.js";

// Filter state whose changes animate: items glide to their new spots, the rest fade.
// Browsers without view transitions just switch right away.
export const useFilter = () => {
    const [category, setCategory] = useState("All");

    const selectCategory = (next) => {
        if (next === category) return;
        revealAll();
        if (!document.startViewTransition || reducedMotion()) {
            setCategory(next);
            return;
        }
        document.startViewTransition(() => flushSync(() => setCategory(next)));
    };

    return [category, selectCategory];
};
