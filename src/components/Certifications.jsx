import React, { useEffect } from 'react';
import './Certifications.css';

const Certifications = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('.cert-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    
    reveals.forEach(reveal => observer.observe(reveal));
    return () => observer.disconnect();
  }, []);

  const certs = [
    {
      title: "MERN Internship",
      domain: "Full Stack Development",
      link: "https://drive.google.com/file/d/1qrJcjpcCYxG178qh-xISYJWdCUqvvBem/view?usp=sharing"
    },
    {
      title: "Design Thinking - A Primer",
      domain: "Product Design",
      link: "https://drive.google.com/file/d/1AMb0_G_OHSPt8qzLCqsC3-fcONuPmNHH/view?usp=sharing"
    },
    {
      title: "Mastering Gen AI",
      domain: "Artificial Intelligence",
      link: "https://drive.google.com/file/d/1qKqqOt9OumNAADezOX0b_cZkq95jpik_/view?usp=sharing"
    },
    {
      title: "Mastering Data Structures and Algorithm",
      domain: "Computer Science",
      link: "https://drive.google.com/file/d/1tqy64fwyai9yzJ-O5svpnyCY7RoGwSYW/view?usp=sharing"
    }
  ];

  return (
    <section id="certifications" className="certifications">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <div className="certs-list">
          {certs.map((cert, index) => (
            <a href={cert.link} target="_blank" rel="noopener noreferrer" key={index} className="cert-card glass reveal">
              <div className="cert-content">
                <p className="cert-domain">{cert.domain}</p>
                <h3 className="cert-title">{cert.title}</h3>
              </div>
              <div className="cert-action">
                <span className="view-cert">View Credential</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
