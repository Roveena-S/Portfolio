import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-[var(--card-bg)] border-t border-[var(--card-border)] pt-16 pb-8 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold font-poppins gradient-text mb-4 inline-block">RS.</h3>
            <p className="text-[var(--text-secondary)] mb-6 max-w-sm">
              Building intelligent applications and scalable web solutions. 
              Always open to exciting new opportunities and collaborations.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[var(--text-secondary)] hover:text-primary transition-colors">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[var(--text-secondary)] hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:contact@roveena.com" className="text-[var(--text-secondary)] hover:text-primary transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-[var(--text-primary)]">Quick Links</h4>
            <ul className="space-y-2 text-[var(--text-secondary)]">
              <li>
                <Link to="home" smooth={true} duration={500} className="hover:text-primary transition-colors cursor-pointer">Home</Link>
              </li>
              <li>
                <Link to="about" smooth={true} duration={500} className="hover:text-primary transition-colors cursor-pointer">About</Link>
              </li>
              <li>
                <Link to="projects" smooth={true} duration={500} className="hover:text-primary transition-colors cursor-pointer">Projects</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-[var(--text-primary)]">Connect</h4>
            <ul className="space-y-2 text-[var(--text-secondary)]">
              <li>
                <a href="https://github.com/roveenas" className="hover:text-primary transition-colors">GitHub</a>
              </li>
              <li>
                <a href="https://linkedin.com/in/roveenas" className="hover:text-primary transition-colors">LinkedIn</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">Contact Form</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-[var(--card-border)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[var(--text-secondary)] text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Roveena S. All rights reserved.
          </p>
          
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer"
            aria-label="Back to Top"
          >
            <ArrowUp size={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
