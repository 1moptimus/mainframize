import React, { useState } from 'react';
import { Send, MapPin, Mail, Youtube } from 'lucide-react';
import Button from '../components/Button';
import './Contact.css';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'course',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => setIsSubmitted(true), 500);
  };

  return (
    <div className="contact-page pb-20">
      <section className="page-header py-16 bg-tertiary border-b">
        <div className="container text-center animate-fade-in">
          <h1 className="text-4xl font-bold mb-4">Get In Touch</h1>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            Have questions about our courses or need custom enterprise training? We're here to help.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-5xl">
          <div className="contact-grid">
            
            {/* Contact Info */}
            <div className="contact-info animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <p className="text-secondary mb-8">
                Fill out the form and our team will get back to you within 24 hours. We're actively looking for instructors who have real-world enterprise experience.
              </p>
              
              <div className="info-list">
                <div className="info-item">
                  <div className="info-icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <p className="text-secondary text-sm">hello@mainframize.edu</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Location</h4>
                    <p className="text-secondary text-sm">Remote / Digital Native</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <div className="info-icon youtube-icon">
                    <Youtube size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">YouTube</h4>
                    <a href="#" className="text-accent text-sm hover:underline">mainframize_channel</a>
                  </div>
                </div>
              </div>

              {/* Decorative Terminal box */}
              <div className="terminal-card mt-12 bg-gray-900 border border-gray-800 rounded-lg p-4">
                <div className="flex gap-2 mb-3">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>
                </div>
                <div className="font-mono text-sm text-green-400">
                  <p className="mb-1">&gt; PING mainframize.edu</p>
                  <p className="text-gray-400">Pinging mainframize.edu with 32 bytes of data:</p>
                  <p className="text-gray-400">Reply from server: SYSTEM ONLINE - WAITING FOR INPUT</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container animate-fade-in" style={{ animationDelay: '150ms' }}>
              {isSubmitted ? (
                <div className="success-message text-center">
                  <div className="success-icon-wrapper mx-auto mb-4">
                    <Send size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-secondary mb-6">
                    Thanks for reaching out. We've received your query and will be in touch shortly.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group grid-2">
                    <div className="input-field">
                      <label htmlFor="name">Full Name</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        required 
                        value={formState.name}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="input-field">
                      <label htmlFor="email">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email"
                        required 
                        value={formState.email}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <select 
                      id="subject" 
                      name="subject"
                      value={formState.subject}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="course">Course Question</option>
                      <option value="enterprise">Enterprise Training</option>
                      <option value="instruct">Become an Instructor</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea 
                      id="message" 
                      name="message"
                      required 
                      rows="5"
                      value={formState.message}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>
                  
                  <Button type="submit" className="w-full mt-4" size="lg">
                    Send Message <Send size={18} className="ml-2" />
                  </Button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
