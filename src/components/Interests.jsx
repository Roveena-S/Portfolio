import React, { useEffect } from 'react';
import './Interests.css';

const Interests = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('.interests-container');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    
    reveals.forEach(reveal => observer.observe(reveal));
    return () => observer.disconnect();
  }, []);

  const domains = [
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Vision",
    "Natural Language Processing",
    "Data Analytics"
  ];

  return (
    <section className="interests">
      <div className="container">
        <h2 className="section-title">Domains of Interest</h2>
        <div className="interests-container glass reveal">
          {domains.map((domain, index) => (
            <div key={index} className="interest-item">
              <div className="interest-dot"></div>
              <span>{domain}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests;
