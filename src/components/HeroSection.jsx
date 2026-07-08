import { motion } from 'framer-motion';
import { Mail, Download } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const HeroSection = () => {
  const [text, setText] = useState('');
  const fullText = "AI & Data Science Student | Full Stack Developer | AI/ML Enthusiast";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText(prev => prev + fullText.charAt(index));
        setIndex(index + 1);
      }, 50); // Typing speed
      return () => clearTimeout(timeout);
    }
  }, [index, fullText]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-primary font-medium mb-4"
          >
            Hello, World!
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold font-poppins mb-4"
          >
            Hi, I'm <span className="gradient-text">Roveena S</span>
          </motion.h1>
          <div className="h-8 md:h-10 mb-6">
            <h2 className="text-xl md:text-2xl font-medium text-[var(--text-secondary)] border-r-2 border-primary pr-2 inline-block animate-pulse">
              {text}
            </h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-[var(--text-secondary)] mb-8 max-w-lg leading-relaxed"
          >
            Passionate about Artificial Intelligence, Machine Learning, Full Stack Development, and solving real-world problems through technology. I enjoy building intelligent applications, scalable web solutions, and continuously learning emerging technologies.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#contact" className="btn-primary flex items-center gap-2">
              <Mail size={18} />
              Contact Me
            </a>
            <a href="/resume.pdf" download className="btn-outline flex items-center gap-2">
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex gap-6 mt-10"
          >
            {[
              { icon: <Github size={24} />, href: "https://github.com", label: "GitHub" },
              { icon: <Linkedin size={24} />, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: <Mail size={24} />, href: "mailto:your.email@example.com", label: "Email" }
            ].map((social, idx) => (
              <a 
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-[var(--text-secondary)] hover:text-primary transition-colors transform hover:-translate-y-1"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default HeroSection;
