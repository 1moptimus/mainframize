import React from 'react';
import { Code, Terminal, Database, Server, Cpu, Activity } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import './Courses.css';

const Courses = () => {
  const courses = [
    {
      title: "COBOL For Beginners",
      description: "Learn the syntax, structure, and philosophy behind the language that processes trillions of dollars daily. No prior experience required.",
      level: "Beginner",
      duration: "6 Weeks",
      icon: Code,
      colorClass: "accent"
    },
    {
      title: "Understanding JCL",
      description: "Master Job Control Language to execute batch programs, manage datasets, and automate mainframe tasks efficiently.",
      level: "Intermediate",
      duration: "4 Weeks",
      icon: Terminal,
      colorClass: "terminal"
    },
    {
      title: "DB2 Database Integration",
      description: "Connect your COBOL programs to DB2 databases. Learn SQL optimization for massive datasets and transaction processing.",
      level: "Advanced",
      duration: "5 Weeks",
      icon: Database,
      colorClass: "warning"
    },
    {
      title: "CICS Transaction Server",
      description: "Build online transaction processing systems. Understand how mainframes handle thousands of concurrent users.",
      level: "Advanced",
      duration: "8 Weeks",
      icon: Activity,
      colorClass: "success"
    },
    {
      title: "Mainframe Architecture",
      description: "A deep dive into z/OS, virtualization, and the hardware that makes zero-downtime systems possible.",
      level: "Intermediate",
      duration: "3 Weeks",
      icon: Server,
      colorClass: "accent"
    },
    {
      title: "Modernizing Legacy Apps",
      description: "Learn strategies for creating API wrappers around legacy COBOL code to integrate with modern web and mobile frontends.",
      level: "Advanced",
      duration: "6 Weeks",
      icon: Cpu,
      colorClass: "terminal"
    }
  ];

  return (
    <div className="courses-page pb-20">
      {/* Header */}
      <section className="page-header py-16 bg-tertiary border-b">
        <div className="container text-center animate-fade-in">
          <h1 className="text-4xl font-bold mb-4">Course Curriculum</h1>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            Comprehensive learning paths designed to take you from writing your first IDENTIFICATION DIVISION to managing complex batch processing systems.
          </p>
        </div>
      </section>

      {/* Course Grid */}
      <section className="section">
        <div className="container">
          <div className="courses-grid-layout">
            {courses.map((course, index) => (
              <div key={index} style={{ animationDelay: `${index * 100}ms` }} className="animate-fade-in">
                <CourseCard 
                  title={course.title}
                  description={course.description}
                  level={course.level}
                  duration={course.duration}
                  icon={course.icon}
                  colorClass={course.colorClass}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
