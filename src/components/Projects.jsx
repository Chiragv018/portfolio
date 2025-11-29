import React from 'react';

const projectsData = [
    {
        id: 1,
        title: 'Cotton Booking Application',
        description: 'Designed and developed an application to streamline cotton booking processes from planning to assigning targets to procuring cotton, achieving 100% process digitalization.',
        tags: ['Python', 'MS SQL', 'Full-Stack'],
        link: '#'
    },
    {
        id: 2,
        title: 'Internal Financial Controls Application',
        description: 'Developed a full-stack web application with secure APIs, 2FA authentication, and improved operational efficiency by 90%.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Python Flask'],
        link: '#'
    },
    {
        id: 3,
        title: 'Tachyon to Ansible Migration',
        description: 'Automated deployment processes using Ansible scripts and Jinja2 templates, reducing deployment time by 80%.',
        tags: ['Ansible', 'Jinja2', 'YAML', 'DevOps'],
        link: '#'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="fade-in-up">Featured Projects</h2>
                <div className="project-grid">
                    {projectsData.map((project, index) => (
                        <div key={project.id} className={`project-card fade-in-up delay-${index + 1}`}>
                            <div className="card-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="tags">
                                    {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                                </div>
                                <a href={project.link} className="btn-link">View Project &rarr;</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
