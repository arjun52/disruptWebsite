import React from 'react';

const FutureProjects = () => {
    const projects = [
        { id: 1, name: 'Project C', description: 'Description for Project C.' },
        { id: 2, name: 'Project D', description: 'Description for Project D.' }
    ];

    return (
        <ul>
            {projects.map(project => (
                <li key={project.id}>
                    <strong>{project.name}</strong>: {project.description}
                </li>
            ))}
        </ul>
    );
};

export default FutureProjects;