import "./App.css";
import React, {useLayoutEffect} from "react";
import {revealOnScroll} from "./components/motion.js";
import {HashRouter, Route, Routes, useLocation} from "react-router-dom";
import {Navbar} from "./components/navbar.jsx";
import {Footer} from "./components/footer.jsx";
import {Landing} from "./pages/landing.jsx";
import {About} from "./pages/about.jsx";
import {Experience} from "./pages/experience.jsx";
import {Projects} from "./pages/projects.jsx";
import {Art} from "./pages/art.jsx";
import {Contact} from "./pages/contact.jsx";

function Pages() {
    const location = useLocation();

    // Each page starts at the top
    useLayoutEffect(() => {
        window.scrollTo(0, 0);
        return revealOnScroll();
    }, [location.pathname]);

    return (
        // The key restarts the fade when the page changes
        <main className="page-body" key={location.pathname}>
            <Routes location={location}>
                <Route index element={<Landing />} />
                <Route path="/index" element={<Landing />} />
                <Route path="/about-me" element={<About />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/art-main" element={<Art />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </main>
    )
}

function App() {
    return (
        <HashRouter>
            <Navbar />
            <Pages />
            <Footer />
        </HashRouter>
    )
}

export default App
