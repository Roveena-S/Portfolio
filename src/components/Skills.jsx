import React, { useEffect } from 'react';
import './Skills.css';

const Skills = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('.skill-category');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    
    reveals.forEach(reveal => observer.observe(reveal));
    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "C", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22C6.5 22 2 17.5 2 12S6.5 2 12 2c2.5 0 4.8 1 6.5 2.5l-2.5 2.5C14.8 5.8 13.5 5 12 5c-3.9 0-7 3.1-7 7s3.1 7 7 7c1.5 0 2.8-.8 4-2l2.5 2.5C16.8 21 14.5 22 12 22z"></path></svg> },
        { name: "C++", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22C6.5 22 2 17.5 2 12S6.5 2 12 2c2.5 0 4.8 1 6.5 2.5l-2.5 2.5C14.8 5.8 13.5 5 12 5c-3.9 0-7 3.1-7 7s3.1 7 7 7c1.5 0 2.8-.8 4-2l2.5 2.5C16.8 21 14.5 22 12 22z"></path><path d="M18 10v4m-2-2h4"></path><path d="M22 10v4m-2-2h4"></path></svg> },
        { name: "Python", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"></path><path d="M12 8v8"></path></svg> },
        { name: "Java", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 16c-1-1-3-1-6-1s-5 0-6 1"></path><path d="M6 13h12"></path><path d="M8 9h8"></path><path d="M14 5c-2 2-3 4-3 6"></path></svg> }
      ]
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="2"></circle><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(135 12 12)"></ellipse></svg> },
        { name: "HTML5", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 3 1.5 15.5L12 22l7.5-3.5L21 3z"></path><path d="M6.5 7h11L17 11H7l.5 5 4.5 1.5 4.5-1.5.25-2.5"></path></svg> },
        { name: "CSS3", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 3 1.5 15.5L12 22l7.5-3.5L21 3z"></path><path d="M17.5 7H6.5l.5 5h10L16.5 17 12 18.5 7.5 17l-.25-2.5"></path></svg> },
        { name: "JavaScript", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M10 16.5c0 1.5-1 2.5-3 2.5s-3-1-3-2.5v-4"></path><path d="M20 16.5c0 1.5-1 2.5-3 2.5s-3-1-3-2.5v-4"></path></svg> }
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5z"></path></svg> },
        { name: "Express.js", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M8 12h8"></path><path d="M12 8v8"></path></svg> },
        { name: "Socket.io", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg> },
        { name: "JWT", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg> }
      ]
    },
    {
      title: "Database & Cloud",
      skills: [
        { name: "MongoDB", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2c-4 0-6 4-6 10s2 10 6 10 6-4 6-10-2-10-6-10z"></path></svg> },
        { name: "SQL", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"></path><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"></path></svg> },
        { name: "PostgreSQL", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"></path><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"></path><path d="M7 9v11M17 9v11"></path></svg> },
        { name: "AWS", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 17.5c4 3.5 10.5 4.5 16 2.5-3 1.5-7 1.5-10 .5"></path><path d="M19 19l2.5-1.5L20 15"></path></svg> }
      ]
    },
    {
      title: "AI & Data Science",
      skills: [
        { name: "Python", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"></path><path d="M12 8v8"></path></svg> },
        { name: "Pandas", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path></svg> },
        { name: "NumPy", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg> },
        { name: "Computer Vision", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg> }
      ]
    },
    {
      title: "Tools & Platforms",
      skills: [
        { name: "VS Code", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 4l-4 4"></path><path d="M6 16l4-4"></path><path d="M16 12l4-4"></path><path d="M12 16l-4 4"></path><circle cx="12" cy="12" r="8"></circle></svg> },
        { name: "GitHub", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg> },
        { name: "Postman", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="M12 3v14"></path><path d="M7 8l5-5 5 5"></path></svg> }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category glass reveal">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, i) => (
                  <div key={i} className="skill-tag-item">
                    <div className="skill-icon">{skill.icon}</div>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
