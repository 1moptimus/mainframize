import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Terminal, Server, ShieldCheck, Code, Database } from 'lucide-react';
import Button from '../components/Button';
import CourseCard from '../components/CourseCard';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container animate-fade-in">
          <div className="hero-content">
            <div className="badge-pill mb-6 inline-flex">
              <span className="badge-pulse"></span>
              Modernizing Legacy Tech
            </div>
            <h1 className="hero-title">
              Learn <span className="text-gradient">COBOL</span> & Mainframe Systems the Practical Way
            </h1>
            <p className="hero-subtitle">
              Master the technology that powers 80% of the world's financial transactions. 
              Designed for modern developers transitioning to enterprise environments.
            </p>
            <div className="hero-actions">
              <Link to="/courses">
                <Button size="lg" className="mr-4">
                  Start Learning <ArrowRight size={20} className="ml-2" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg">
                  Why Mainframes?
                </Button>
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="code-window">
              <div className="window-header">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
                <span className="window-title">HELLOWORLD.CBL</span>
              </div>
              <div className="window-body mono">
                <p className="code-comment">000100 IDENTIFICATION DIVISION.</p>
                <p className="code-line">000200 PROGRAM-ID. HELLOWORLD.</p>
                <p className="code-empty">&nbsp;</p>
                <p className="code-comment">000300 ENVIRONMENT DIVISION.</p>
                <p className="code-empty">&nbsp;</p>
                <p className="code-comment">000400 DATA DIVISION.</p>
                <p className="code-empty">&nbsp;</p>
                <p className="code-comment">000500 PROCEDURE DIVISION.</p>
                <p className="code-line pl-4">000600     DISPLAY "WELCOME TO MAINFRAMIZE".</p>
                <p className="code-line pl-4">000700     STOP RUN.</p>
              </div>
            </div>
            {/* Decorative elements behind the code window */}
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
          </div>
        </div>
      </section>

      {/* Value Proposition / Features */}
      <section className="features-section section bg-tertiary">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Why Learn Enterprise Systems?</h2>
            <p className="section-subtitle">
              Legacy doesn't mean dead. It means proven, scalable, and essential.
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon icon-blue">
                <ShieldCheck size={28} />
              </div>
              <h3 className="feature-title">Rock-Solid Reliability</h3>
              <p className="feature-desc">
                Learn why banks and insurance companies still trust mainframes for their most critical, high-volume transactions.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon icon-green">
                <Server size={28} />
              </div>
              <h3 className="feature-title">Massive Processing Power</h3>
              <p className="feature-desc">
                Understand the architecture designed specifically for unmatched I/O performance and batch processing capabilities.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon icon-purple">
                <Terminal size={28} />
              </div>
              <h3 className="feature-title">High Demand Skills</h3>
              <p className="feature-desc">
                As senior developers retire, the industry faces a critical shortage of talent capable of maintaining these vital systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="courses-section section">
        <div className="container">
          <div className="section-header flex-between mb-12">
            <div>
              <h2 className="section-title">Start Your Journey</h2>
              <p className="section-subtitle mt-2">
                Structured paths from complete beginner to enterprise-ready.
              </p>
            </div>
            <Link to="/courses" className="view-all-link desktop-only">
              View All Courses <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="course-grid">
            <CourseCard 
              title="COBOL For Beginners"
              description="Learn the syntax, structure, and philosophy behind the language that processes trillions of dollars daily."
              level="Beginner"
              duration="6 Weeks"
              icon={Code}
              colorClass="accent"
            />
            <CourseCard 
              title="Understanding JCL"
              description="Master Job Control Language to execute batch programs, manage datasets, and automate mainframe tasks."
              level="Intermediate"
              duration="4 Weeks"
              icon={Terminal}
              colorClass="terminal"
            />
            <CourseCard 
              title="DB2 Database Integration"
              description="Connect your COBOL programs to DB2 databases. Learn SQL optimization for massive datasets."
              level="Advanced"
              duration="5 Weeks"
              icon={Database}
              colorClass="warning"
            />
          </div>
          
          <div className="mobile-only mt-8 text-center">
            <Link to="/courses">
              <Button variant="outline" className="w-full">
                View All Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta-section section text-center">
        <div className="container cta-container">
          <h2 className="cta-title">Ready to bridge the gap between modern and legacy?</h2>
          <p className="cta-subtitle">Join thousands of developers expanding their enterprise skill set.</p>
          <Link to="/courses">
            <Button size="lg" className="cta-button">
              Start Learning Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
