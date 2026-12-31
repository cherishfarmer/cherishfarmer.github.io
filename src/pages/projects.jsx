import React from "react";
import {FilterBar} from "../components/filter-bar.jsx";
import {ZoomImage} from "../components/zoom-image.jsx";
import {useFilter} from "../components/use-filter.js";

const ProjectCard = ({ href, title, description, src, github, devlog, crop = "top", linkText = "View project", transitionName }) => {
    return (
        <article className="project-card" style={{ viewTransitionName: transitionName }}>
            {/* The screenshot is optional */}
            {src && <ZoomImage className={`project-image crop-${crop}`} src={src} label={`Enlarge image of ${title}`}/>}
            <h2>{href ? <a href={href}>{title}</a> : title}</h2>
            <p>{description}</p>
            <div className="project-links">
                {href && <a href={href}>{linkText}</a>}
                {devlog && <a href={devlog}>Follow the devlog</a>}
                {github && <a href={github}>GitHub</a>}
                {!github && !devlog && <span>Private code</span>}
            </div>
        </article>
    )
}

const categories = ["Websites", "Games", "Psychology"];

// A project can be in more than one category.
const projects = [
    {
        title: "Tapioca Terrace (2026-present)",
        categories: ["Games"],
        devlog: "https://www.instagram.com/cherubit.dev/",
        src: "/project-images/tapioca-terrace-title.png",
        crop: "left",
        description: "A cozy 2D pixel art game about growing ingredients, discovering boba recipes, and building relationships with your regulars. All of the art is hand-made. Work in progress. (Godot, GDScript, Aseprite)",
    },
    {
        title: "MeowRS (2026-present)",
        categories: ["Games"],
        href: "https://cherubit.itch.io/meowrs",
        linkText: "Play on itch.io",
        devlog: "https://www.instagram.com/cherubit.dev/",
        src: "/project-images/meowrs-title.png",
        crop: "center",
        description: "A cat-themed take on the card game Egyptian Ratscrew. Play against bots, with a friend on the same keyboard, or online with up to 4 players. Work in progress. (Godot)",
    },
    {
        title: "Sweet Dots Inventory Manager (2026)",
        categories: ["Websites"],
        href: "https://sweetdots-inventory.vercel.app/",
        github: "https://github.com/cherishfarmer/sweetdots-inventory",
        src: "/project-images/sdinventory-ss.png",
        description: "A full-stack inventory management system for café operations featuring real-time tracking, automated email reports, and role-based authentication with admin dashboard for employee and item management. (Next.js, TypeScript, PostgreSQL, Tailwind, JWT Auth, Vercel)",
    },
    {
        title: "Sweet Dots Schedule (2026)",
        categories: ["Websites"],
        href: "https://sweetdots-scheduler.vercel.app/",
        github: "https://github.com/cherishfarmer/sweetdots-scheduler",
        src: "/project-images/sweetdots-scheduler-ss.png",
        description: "A modern employee scheduling web application that integrates Google Sheets API to display schedules beautifully and conveniently while maintaining privacy and security. (React, Tailwind, Google Sheets API, Vercel)",
    },
    {
        title: "Faunology Tower Defense (2026)",
        categories: ["Games"],
        href: "https://faunologytd.com/",
        github: "https://github.com/cherishfarmer/faunology",
        src: "/project-images/faunology-ss.png",
        description: "A tower defense game featuring fauna-themed gameplay.",
    },
    {
        title: "Graduate Student Council Website (2026)",
        categories: ["Websites"],
        href: "https://vanderbiltgsc.vercel.app/",
        github: null,
        src: "/project-images/gsc-ss.png",
        description: "Website for Vanderbilt's Graduate Student Council.",
    },
    {
        title: "Vanderbilt: Programmers of Gaming Site (2025)",
        categories: ["Websites"],
        href: "https://vpog.github.io/vpog-site/",
        github: "https://github.com/cherishfarmer/vpog-site",
        src: "/project-images/vpog-ss.png",
        description: "Official website for Vanderbilt's Programmers of Gaming club, featuring information about the organization, its members, and ongoing game projects. (HTML, CSS, JavaScript)",
    },
    {
        title: "Coffeepocalypse (2024-present)",
        categories: ["Games"],
        href: "https://github.com/VPog",
        github: "https://github.com/VPog",
        src: "/project-images/coffeepocalypse-ss.png",
        description: "Run a cafe by day, and survive scrounging for supplies at night in a post-apocalyptic world. Game being developed by Vanderbilt: Programmers of Gaming at Vanderbilt University. Led art team and contributed assets made in Procreate to game including logo. Helped integrate art and develop codebase in Unity. (Work in progress)",
    },
    {
        title: "Personal Website (2024-Present)",
        categories: ["Websites"],
        href: "https://cherishfarmer.github.io/",
        github: "https://github.com/cherishfarmer/cherishfarmer.github.io",
        src: "/project-images/personalwebsite-ss.png",
        description: "Personal website showcasing artwork and projects worked on. Includes information about me, my resume, and a contact form that goes to my email. (React, Vite, HTML, CSS, JavaScript)",
    },
    {
        title: "Minesweeper in Assembly (2025)",
        categories: ["Games"],
        href: "https://github.com/cherishfarmer/minesweeper-assembly",
        github: "https://github.com/cherishfarmer/minesweeper-assembly",
        src: "/project-images/minesweeper-ss.png",
        description: "Recreated classic Minesweeper in 68k Assembly. (Assembly)",
    },
    {
        title: "Multitasking Experiment (2025)",
        categories: ["Psychology"],
        href: "https://cherishfarmer.github.io/multitasking-experiment/",
        github: "https://github.com/cherishfarmer/multitasking-experiment",
        src: "/project-images/multitasking-ss.png",
        description: "A prototype to run a multitasking experiment. Had over 100 participants. (HTML, CSS, JavaScript, jsPsych)",
    },
    {
        title: "Cardish Games (2025)",
        categories: ["Games"],
        href: "https://cardishgames.com/game/6a2d89d1857a23914dad32aa",
        github: null,
        src: "/project-images/cardish-ss.png",
        description: "A card-based game built for the Cardish Games platform.",
    },
    {
        title: "Visual Snow Simulator (2025)",
        categories: ["Websites", "Psychology"],
        href: "https://cherishfarmer.github.io/visual-snow-simulator/",
        github: "https://github.com/cherishfarmer/visual-snow-simulator",
        src: "/project-images/vss-ss.png",
        description: "An interactive web tool to help people understand what Visual Snow Syndrome (VSS) looks like. (HTML/CSS/JavaScript)",
    },
    {
        title: "Self Bloom (2025)",
        categories: ["Websites", "Psychology"],
        href: "https://cherishfarmer.github.io/self-bloom/",
        github: "https://github.com/cherishfarmer/self-bloom",
        src: "/project-images/selfbloom-ss.png",
        description: "An interactive website designed to promote self-love, positive self image, and self-care, featuring rotating quotes with a dreamy background. (HTML/CSS/JavaScript)",
    },
    {
        title: "Love Me, Love Me Not (2024-2025)",
        categories: ["Games"],
        href: "https://cherubit.itch.io/love-me-love-me-not",
        github: "https://github.com/cherishfarmer/love-me-love-me-not",
        src: "/project-images/lovemenot-ss.png",
        description: "Retro twist on a classic game. (Unity, C#, Aseprite)",
    },
    {
        title: "Concert Band Website (2024-2025)",
        categories: ["Websites"],
        href: "https://universityconcertband.vercel.app/",
        github: "https://github.com/UniversityConcertBand/universityconcertband.github.io",
        src: "/project-images/ucb-ss.png",
        description: "Website for Vanderbilt's University Concert Band that provides information about the organization. (HTML/CSS/JavaScript)",
    },
];

export const Projects = () => {
    const [category, setCategory] = useFilter();
    const visible = projects.filter((project) => category === "All" || project.categories.includes(category));

    return (
        <>
            <h1>Projects</h1>
            <FilterBar label="Filter projects" options={categories} selected={category} onSelect={setCategory}/>
            <div className="projects-grid">
                {visible.map((project) => (
                    <ProjectCard key={project.title} {...project}
                                 transitionName={`project-${projects.indexOf(project)}`}/>
                ))}
            </div>
        </>
    )
}
