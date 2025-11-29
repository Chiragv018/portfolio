import React from 'react';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-bg"></div>
            <div className="container hero-content">
                <h1 className="fade-in-up">Hello, I'm <span className="highlight gradient-text">Chirag Verma</span></h1>
                <p className="subtitle fade-in-up delay-1">Consultant Digital Initiatives | Full-Stack Developer</p>
                <div className="cta-group fade-in-up delay-2">
                    <a href="#projects" className="btn primary">View My Work</a>
                    <a href="#contact" className="btn outline">Contact Me</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
