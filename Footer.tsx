import React from 'react';
import { Mail } from 'lucide-react';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="app-footer">
      <div className="footer-content">
        <p className="copyright-text">
          &copy; {currentYear} Surprise for Lokhavarshni! All rights reserved.
        </p>
        <span className="footer-divider">•</span>
        <button 
          id="footer-contact-link"
          onClick={onOpenContact}
          className="contact-link-btn"
          aria-label="Open contact page"
        >
          <Mail className="inline-block w-3.5 h-3.5 mr-1" />
          Contact Us
        </button>
      </div>
    </footer>
  );
};
