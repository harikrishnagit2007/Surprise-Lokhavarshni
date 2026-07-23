import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, MessageSquare, User } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div id="contact-modal" className="modal active" style={{ zIndex: 1100 }}>
      <div className="modal-content contact-modal-content">
        <button 
          id="close-contact-modal"
          className="close-modal" 
          onClick={handleReset}
          aria-label="Close modal"
        >
          &times;
        </button>

        {submitted ? (
          <div className="contact-success-state">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-3 mx-auto animate-bounce" />
            <h3 className="text-xl font-bold text-teal-800 mb-2">Message Received! 💌</h3>
            <p className="text-sm text-teal-700 mb-6 leading-relaxed">
              Thank you, <strong>{name}</strong>! Your message has been sent successfully.
            </p>
            <button id="btn-close-contact-success" className="btn-action" onClick={handleReset}>
              Close Window ✨
            </button>
          </div>
        ) : (
          <div className="contact-form-container">
            <div className="contact-header">
              <div className="contact-icon-wrapper">
                <Mail className="w-6 h-6 text-pink-500" />
              </div>
              <h3>Contact Us 📬</h3>
              <p>Have a question or message? Get in touch with us!</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="contact-name">
                  <User className="w-3.5 h-3.5 inline mr-1" /> Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">
                  <Mail className="w-3.5 h-3.5 inline mr-1" /> Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  <MessageSquare className="w-3.5 h-3.5 inline mr-1" /> Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={3}
                  placeholder="Write your note or question here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="form-input textarea-input"
                />
              </div>

              <button id="btn-send-contact" type="submit" className="btn-action btn-send-message">
                <Send className="w-4 h-4 mr-2 inline" /> Send Message
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
