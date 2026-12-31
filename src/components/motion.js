// Shared helpers for the site's animations. Everything checks this first.
export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const REVEALED = ".timeline > li, .stats li, .inventory-slot, .project-card, .art-item, .contact-list li";

// Items rise into place as they scroll into view. Returns a cleanup function.
export const revealOnScroll = () => {
    if (reducedMotion()) return () => {};
    const observer = new IntersectionObserver((entries) => {
        entries.filter((entry) => entry.isIntersecting).forEach(({ target }, i) => {
            observer.unobserve(target);
            target.style.setProperty("--reveal-delay", `${Math.min(i, 12) * 45}ms`);
            target.classList.replace("will-reveal", "reveal");
        });
    }, { rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(REVEALED).forEach((item) => {
        item.classList.add("will-reveal");
        observer.observe(item);
    });
    return () => observer.disconnect();
};

// Filtering moves items around, so nothing should still be waiting to appear
export const revealAll = () =>
    document.querySelectorAll(".will-reveal, .reveal").forEach((item) => item.classList.remove("will-reveal", "reveal"));
