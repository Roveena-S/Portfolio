import React, { useEffect } from 'react';
import './Resume.css';

const Resume = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('.resume-box');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    
    reveals.forEach(reveal => observer.observe(reveal));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="resume" className="resume">
      <div className="container">
        <div className="resume-box glass reveal">
          <div className="resume-content">
            <h2>Looking for my complete professional details?</h2>
            <p>You can download my full resume to get a comprehensive overview of my education, skills, and projects.</p>
          </div>
          <a 
            href="https://drive.google.com/file/d/1BzoE_oUa3GJ_Dmp07wkXH6DD5PhYJDU5/view?usp=sharing" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary download-btn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
