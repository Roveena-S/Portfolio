import React, { useEffect } from 'react';
import './About.css';

const About = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('.about-content');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    
    reveals.forEach(reveal => observer.observe(reveal));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content glass reveal">
          <div className="about-text">
            <p>
              I'm a third year B.Tech student in Artificial Intelligence and Data Science, genuinely passionate about building real-world solutions using AI, Machine Learning and Data Science. I enjoy solving practical problems, exploring new technologies and continuously improving my skills through projects, internships and hackathons.
            </p>
            <p>
              My interests include Artificial Intelligence, Machine Learning, Computer Vision, Natural Language Processing and Data Analytics. I believe in learning by building and creating solutions that have real-world impact.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-box">
              <h3>3rd Year</h3>
              <p>B.Tech Student</p>
            </div>
            <div className="stat-box">
              <h3>AI & DS</h3>
              <p>Specialization</p>
            </div>
            <div className="stat-box">
              <h3>3+</h3>
              <p>Major Projects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
