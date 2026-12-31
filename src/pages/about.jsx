import React from "react";
import {Inventory} from "../components/inventory.jsx";

const stats = [
    { name: "Communication", hearts: 5 },
    { name: "Leadership", hearts: 5 },
    { name: "Teamwork", hearts: 5 },
    { name: "Conflict Resolution", hearts: 5 },
    { name: "Time Management", hearts: 4 },
    { name: "Customer Service", hearts: 4 },
    { name: "Instruction", hearts: 4 },
];

export const About = () => {
    return (
        <>
            <h1>About Me</h1>
            <section className="split">
                <div className="lead">
                    <p>I am a Vanderbilt University graduate with a bachelor's in computer science
                        and psychology and a minor in art. Currently I work as a software developer in the Nashville
                        area.</p>
                    <p>In my free time, I do game development, weight-lift, thrift, and try new cafes. I love playing
                        video games and listening to music as well.</p>
                </div>
                <img className="photo" src="/media/graduation.jpg" alt="Cherish in a cap and gown holding her Vanderbilt diploma"/>
            </section>

            <div className="about-grid">
                <section className="game-panel">
                    <h2>Inventory</h2>
                    <Inventory/>
                </section>
                <section className="game-panel">
                    <h2>Stats</h2>
                    <ul className="stats">
                        {stats.map(({ name, hearts }) => (
                            <li key={name}>
                                <span>{name}</span>
                                <span className="stats-hearts" role="img" aria-label={`${hearts} out of 5 hearts`}>
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <span key={n} className={n <= hearts ? "heart" : "heart heart-empty"}/>
                                    ))}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </>
    )
}
