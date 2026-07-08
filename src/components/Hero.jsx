import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const phrases = [
    "AI Engineer", 
    "Full Stack Developer", 
    "Problem Solver", 
    "Building intelligent AI systems"
  ];

  useEffect(() => {
    let timer = setTimeout(() => {
      const i = loopNum % phrases.length;
      const fullText = phrases[i];

      setText(
        isDeleting 
          ? fullText.substring(0, text.length - 1) 
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 40 : 80);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, phrases]);

  useEffect(() => {
    const reveals = document.querySelectorAll('.hero-content, .hero-image-wrapper');
    reveals.forEach(reveal => {
      reveal.classList.add('active');
    });
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-container container">
        <div className="hero-content reveal">
          <h1 className="hero-title">
            <span className="name">Roveena S</span>
          </h1>
          <div className="hero-subtitles">
            <p>AI & Data Science Undergraduate</p>
            <p className="typing-transition">
              {text}<span className="cursor-blink">|</span>
            </p>
          </div>
          <p className="hero-desc">
            A passionate B.Tech student specializing in Artificial Intelligence and Data Science, focused on building practical AI solutions, computer vision systems and data-driven applications.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
              View Projects
            </a>
          </div>
        </div>
        
        <div className="hero-image-wrapper reveal" style={{transitionDelay: '0.2s'}}>
          <div className="image-frame">
            <img 
              src="/profile.png" 
              alt="Roveena S" 
              className="profile-img" 
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = "https://ui-avatars.com/api/?name=Roveena+S&size=512&background=3b82f6&color=fff";
              }}
            />
          </div>
          <div className="glow-effect"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
