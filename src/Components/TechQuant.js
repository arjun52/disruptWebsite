import React, { useState, useEffect } from 'react';
import TechQuantOpeningScreen from './TechQuantComponents/TechQuantOpeningScreen';
import Footer from './HomeComponents/Footer';

const techProjects = [
    { id: 1, name: 'Tech Project 1', description: 'stuff', date: '2025-08' },
    { id: 2, name: 'Tech Project 2', description: 'stuff', date: '2025-03' },
    { id: 3, name: 'Tech Project 3', description: 'stuff', date: '2024-10' },
    { id: 4, name: 'Tech Project 4', description: 'stuff', date: '2024-01' }
];

const quantProjects = [
    { id: 1, name: 'Quant Project 1', description: 'stuff', date: '2025-07' },
    { id: 2, name: 'Quant Project 2', description: 'stuff', date: '2025-02' },
    { id: 3, name: 'Quant Project 3', description: 'stuff', date: '2024-09' },
    { id: 4, name: 'Quant Project 4', description: 'stuff', date: '2024-02' }
];

function formatDate(dateStr) {
    const [year, month] = dateStr.split('-');
    return `${year}, ${new Date(dateStr).toLocaleString('default', { month: 'long' })}`;
}

function Timeline({ projects, side }) {
    return (
        <div className="timeline-outer">
            <div className="timeline-line" />
            {projects.map((project, idx) => (
                <div
                    key={project.id}
                    className={`timeline-row ${idx % 2 === 0 ? 'left' : 'right'} ${side}`}
                    style={{
                        justifyContent: idx % 2 === 0 ? 'flex-start' : 'flex-end'
                    }}
                >
                    <div className="timeline-dot" />
                    <div className="timeline-content">
                        <h3>{project.name}</h3>
                        <span className="timeline-date">{formatDate(project.date)}</span>
                        <p>{project.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

const TechQuant = () => {
    const [hamburgerMenuOpen, setHamburgerMenuOpen] = useState(false);

    const toggleHamburgerMenu = () => {
        setHamburgerMenuOpen(!hamburgerMenuOpen);
    };

    useEffect(() => {
        if (hamburgerMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [hamburgerMenuOpen]);

    return (
        <div>
            <TechQuantOpeningScreen
                hamburgerMenuOpen={hamburgerMenuOpen}
                toggleHamburgerMenu={toggleHamburgerMenu}
            />
            <div className="flex justify-between px-8 py-12 bg-black" style={{ minHeight: '70vh' }}>
                {/* Tech Timeline */}
                <div className="w-1/3 flex flex-col items-center">
                    <h2 className="mb-8 text-2xl font-bold text-[#b5f727]">Tech Projects</h2>
                    <Timeline projects={techProjects} side="tech" />
                </div>
                {/* Spacer */}
                <div className="w-1/12" />
                {/* Quant Timeline */}
                <div className="w-1/3 flex flex-col items-center">
                    <h2 className="mb-8 text-2xl font-bold text-[#b5f727]">Quant Projects</h2>
                    <Timeline projects={quantProjects} side="quant" />
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default TechQuant;