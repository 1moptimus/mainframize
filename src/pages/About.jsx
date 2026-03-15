import React from 'react';
import { Shield, BookOpen, Clock } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page pb-20">
      <section className="page-header py-16 bg-tertiary border-b">
        <div className="container text-center animate-fade-in">
          <h1 className="text-4xl font-bold mb-4">Our Mission</h1>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            Bridging the widening gap between retiring mainframe experts and the modern generation of software developers.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-4xl">
          
          <div className="about-content animate-fade-in">
            <h2 className="text-3xl font-bold mb-6">Why Mainframize Exists</h2>
            <p className="about-text">
              The tech world is obsessed with the new. New frameworks, new paradigms, new languages. But beneath the shiny surface of modern banking apps, insurance portals, and retail checkout systems lies deeply entrenched, massively scalable, 40-year-old technology: <strong>The Mainframe.</strong>
            </p>
            <p className="about-text">
              An estimated <strong>$3 trillion</strong> in daily commerce flows through COBOL systems. Yet, computer science programs have stopped teaching it. The engineers who wrote and maintained these systems are retiring rapidly, creating a massive skills shortage.
            </p>
            <p className="about-text mb-12">
              Mainframize was created to solve this problem. We take the mystery out of enterprise systems, teaching JCL, COBOL, and DB2 using modern pedagogical methods, clean interfaces, and relatable analogies for today's web developers.
            </p>

            <div className="about-grid mb-12">
              <div className="about-card text-center">
                <div className="about-icon-wrapper mx-auto mb-4">
                  <Shield size={32} className="text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-2">Preserve</h3>
                <p className="text-secondary text-sm">
                  Keeping mission-critical knowledge alive for the next generation of engineers.
                </p>
              </div>
              <div className="about-card text-center">
                <div className="about-icon-wrapper mx-auto mb-4">
                  <BookOpen size={32} className="text-warning" />
                </div>
                <h3 className="text-xl font-bold mb-2">Educate</h3>
                <p className="text-secondary text-sm">
                  Making legacy technology accessible, understandable, and surprisingly enjoyable.
                </p>
              </div>
              <div className="about-card text-center">
                <div className="about-icon-wrapper mx-auto mb-4">
                  <Clock size={32} className="text-success" />
                </div>
                <h3 className="text-xl font-bold mb-2">Modernize</h3>
                <p className="text-secondary text-sm">
                  Teaching developers how to safely build APIs and modern wrappers around old systems.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
