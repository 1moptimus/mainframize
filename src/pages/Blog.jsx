import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Blog.css';

const Blog = () => {
  const articles = [
    {
      title: "Why Banks Still Rely on COBOL in 2026",
      excerpt: "Despite the rise of modern stacks, the financial sector continues to process trillions of dollars through legacy IBM mainframes. Here is why the migration hasn't happened.",
      date: "Mar 10, 2026",
      author: "Sarah Jenkins",
      category: "Industry",
      readTime: "8 min read"
    },
    {
      title: "Setting up a Free Mainframe Emulator for Local Development",
      excerpt: "Step-by-step guide to installing Hercules and TK4- so you can compile and run COBOL and JCL directly on your modern laptop.",
      date: "Feb 28, 2026",
      author: "David Chen",
      category: "Tutorial",
      readTime: "12 min read"
    },
    {
      title: "The Anatomy of a Batch Processing Job",
      excerpt: "Understanding how nightly batch processes work in large organizations, and why they are more efficient than real-time updates for certain workflows.",
      date: "Feb 15, 2026",
      author: "Marcus Johnson",
      category: "Architecture",
      readTime: "6 min read"
    },
    {
      title: "API Wrappers: Connecting React to 40-Year-Old Code",
      excerpt: "How modern enterprises use REST APIs to safely expose legacy business logic to new web and mobile applications.",
      date: "Jan 22, 2026",
      author: "Elena Rodriguez",
      category: "Modernization",
      readTime: "10 min read"
    }
  ];

  return (
    <div className="blog-page pb-20">
      <section className="page-header py-16 bg-tertiary border-b">
        <div className="container text-center animate-fade-in">
          <h1 className="text-4xl font-bold mb-4">Learning Resources</h1>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            Tutorials, industry insights, and guides on working with enterprise systems.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-4xl">
          <div className="articles-list">
            {articles.map((article, index) => (
              <article key={index} className="blog-card animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="blog-meta mb-3">
                  <span className="blog-category">{article.category}</span>
                  <span className="meta-divider">•</span>
                  <span className="blog-date flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {article.date}
                  </span>
                  <span className="meta-divider">•</span>
                  <span className="blog-author flex items-center">
                    <User size={14} className="mr-1" />
                    {article.author}
                  </span>
                </div>
                
                <h2 className="blog-title mb-3">
                  <Link to="#">{article.title}</Link>
                </h2>
                
                <p className="blog-excerpt text-secondary mb-4">
                  {article.excerpt}
                </p>
                
                <div className="blog-footer flex items-center justify-between">
                  <Link to="#" className="read-more-link flex items-center text-accent font-medium">
                    Read Article <ArrowRight size={16} className="ml-1" />
                  </Link>
                  <span className="text-sm text-tertiary">{article.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
