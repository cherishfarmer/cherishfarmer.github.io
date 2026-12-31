import React from "react";
import {Link} from "react-router";
import {Typed} from "../components/typed.jsx";

export const Landing = () => {
    return (
        <section className="split hero">
            <div>
                <p className="lead-in">Software developer in Nashville, Tennessee</p>
                <h1><Typed text={"Hi, I'm Cherish.\u00a0♡"}/></h1>
                <p className="lead">I am a <strong>programmer</strong> and <strong>designer</strong> interested in the
                    intersection between <strong>psychology</strong> and <strong>computer science</strong>.</p>
                <div className="button-row">
                    <Link className="button button-main" to="/projects">View my projects</Link>
                    <Link className="button" to="/contact">Let's connect</Link>
                </div>
            </div>
            <img className="photo" src="/media/portraitme.png" alt="Cherish Farmer"/>
        </section>
    )
}
