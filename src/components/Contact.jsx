import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container content-center">
                <h2 className="fade-in-up">Get In Touch</h2>
                <p className="fade-in-up delay-1">I'm currently open to new opportunities and exciting projects. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
                <a href="mailto:chiragv018@gmail.com" className="btn primary fade-in-up delay-2">Say Hello</a>

                <div className="social-links fade-in-up delay-3">
                    <a href="https://www.linkedin.com/in/chiragv018" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="tel:+919988811118" target="_blank" rel="noopener noreferrer">Phone</a>
                    <a href="mailto:chiragv018@gmail.com" target="_blank" rel="noopener noreferrer">Email</a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
