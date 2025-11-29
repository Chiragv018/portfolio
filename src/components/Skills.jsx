import React from 'react';

const skillsData = [
    { category: 'Programming', items: ['Python', 'HTML', 'CSS', 'JavaScript'] },
    { category: 'Databases & Tools', items: ['MS SQL', 'Azure DevOps', 'GitLab', 'Ansible'] },
    { category: 'Other Skills', items: ['Data Analysis', 'PowerBI', 'Prompt Engineering', 'Communication'] }
];

const Skills = () => {
    return (
        <section id="skills" className="skills">
            <div className="container">
                <h2 className="fade-in-up">Technical Skills</h2>
                <div className="skills-grid">
                    {skillsData.map((skillGroup, index) => (
                        <div key={skillGroup.category} className={`skill-category fade-in-up delay-${index + 1}`}>
                            <h3>{skillGroup.category}</h3>
                            <ul className="skills-list">
                                {skillGroup.items.map(skill => (
                                    <li key={skill}>{skill}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
