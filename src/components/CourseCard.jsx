import React from 'react';
import { BookOpen, Clock, BarChart } from 'lucide-react';
import Button from './Button';
import './CourseCard.css';

const CourseCard = ({ 
  title, 
  description, 
  level, 
  duration, 
  icon: Icon,
  colorClass = 'accent' 
}) => {
  return (
    <div className={`course-card card-${colorClass}`}>
      <div className="card-header">
        <div className="card-icon-wrapper">
          {Icon ? <Icon size={24} /> : <BookOpen size={24} />}
        </div>
        <div className="card-badges">
          <span className="badge level-badge">
            <BarChart size={14} className="mr-1" />
            {level}
          </span>
        </div>
      </div>
      
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        
        <div className="card-meta">
          <span className="meta-item">
            <Clock size={16} />
            {duration}
          </span>
        </div>
      </div>
      
      <div className="card-footer">
        <Button variant="outline" className="w-full">
          View Syllabus
        </Button>
      </div>
    </div>
  );
};

export default CourseCard;
