import React from 'react';

const PastProjects = () => {
    const projects = [
        { id: 1, name: 'Project A', description: 'Description for Project A.' },
        { id: 2, name: 'Project B', description: 'Description for Project B.' }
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

export default PastProjects;