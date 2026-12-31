import React from "react";

const work = [
    {
        dates: "June 2026 to present",
        role: "Software Developer",
        place: "Integra Loan Tech, Brentwood, TN",
        points: [
            "Work across the full stack using C#, TypeScript, JavaScript, Angular, React, and Node.js.",
        ],
    },
    {
        dates: "Sept. 2025 to May 2026",
        role: "Undergraduate Research Assistant",
        place: "Wallace Multisensory Research Lab, Vanderbilt University",
        points: [
            "Collaborated with interdisciplinary researchers to design gameplay mechanics for Unity-based auditory perception training software, using C# and Unity's audio tools.",
            "Conducted literature reviews on auditory perception to inform the design of interactive training modules.",
        ],
    },
    {
        dates: "May 2025 to Aug. 2025",
        role: "Software Engineer Intern",
        place: "Iron Galaxy Studios, Nashville, TN",
        points: [
            "Prototyped gameplay features in Unreal Engine for a AAA sports simulation.",
            "Collaborated with a team of 14 developers and designers in an Agile workflow, including stand-ups and sprint planning.",
        ],
    },
    {
        dates: "May 2023 to Aug. 2023",
        role: "Instructor",
        place: "iCode, Norman, OK",
        points: [
            "Taught 30+ elementary and middle school students to make video games, digital art, and animation.",
        ],
    },
    {
        dates: "Aug. 2022 to May 2026",
        role: "General Manager",
        place: "Sweet Dots Bakery Cafe, Nashville, TN",
        points: [
            "Promoted from Assistant Manager to General Manager in March 2024.",
            "Designed and built the cafe's inventory management system and employee scheduling web apps.",
            "Managed hiring, onboarding, training, scheduling, and performance feedback for 10+ staff members.",
            "Worked with the owners on long-term business and staffing strategies.",
        ],
    },
];

const education = [
    {
        dates: "Aug. 2022 to May 2026",
        role: "Vanderbilt University",
        place: "Bachelor's degree in Computer Science and Psychology, Minor in Art",
        points: [
            "QuestBridge Scholar and Dean's List.",
            "Teaching Assistant for CS 4278, Principles of Software Engineering.",
            "Art Lead for Vanderbilt: Programmers of Gaming, leading a 10-person team and integrating 50+ art and UI assets into Coffeepocalypse, a Unity-based survival action game.",
            "President and Chamber Coordinator of the University Concert Band.",
        ],
    },
];

const Timeline = ({ items }) => (
    <ol className="timeline">
        {items.map(({ dates, role, place, points }) => (
            <li key={role}>
                <p className="timeline-dates">{dates}</p>
                <div>
                    <h3>{role}</h3>
                    <p className="timeline-place">{place}</p>
                    <ul>
                        {points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                </div>
            </li>
        ))}
    </ol>
);

export const Experience = () => {
    return (
        <>
            <div className="page-heading">
                <h1>Experience</h1>
                <a className="button" href="/Cherish_Farmer_Resume.pdf">View my resume</a>
            </div>
            <Timeline items={work}/>
            <h2>Education</h2>
            <Timeline items={education}/>
        </>
    )
}
