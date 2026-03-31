import React from 'react';
import { FaExternalLinkAlt, FaCalendar, FaAward } from 'react-icons/fa';

const CertificateCard = ({ certificate }) => {
  return (
    <div className="certificate-card">
      <div className="certificate-image-container">
        {certificate.image ? (
          <img 
            src={certificate.image} 
            alt={certificate.title}
            className="certificate-image"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className="certificate-placeholder" style={{ display: certificate.image ? 'none' : 'flex' }}>
          <FaAward size={40} />
        </div>
      </div>
      
      <div className="certificate-content">
        <h3 className="certificate-title">{certificate.title}</h3>
        
        <div className="certificate-organization">
          <span className="organization-name">{certificate.organization}</span>
        </div>
        
        <div className="certificate-date">
          <FaCalendar className="date-icon" />
          <span>{certificate.date}</span>
        </div>
        
        {certificate.skills && certificate.skills.length > 0 && (
          <div className="certificate-skills">
            {certificate.skills.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        )}
        
        <a 
          href={certificate.link}
          target="_blank"
          rel="noopener noreferrer"
          className="certificate-link"
        >
          <FaExternalLinkAlt className="link-icon" />
          View Certificate
        </a>
      </div>
    </div>
  );
};

export default CertificateCard;
