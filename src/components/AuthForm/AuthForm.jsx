import React from 'react';
import Link from 'next/link';
import './AuthForm.css';

const AuthForm = ({ title, children, footerText, footerLinkText, footerLinkHref }) => {
  return (
    <div className="auth-container">
      <div className="auth-overlay"></div>
      <div className="auth-card">
        <h2 className="auth-title">{title}</h2>
        <div className="auth-content">
          {children}
        </div>
        <div className="auth-footer">
          <span className="auth-footer-text">{footerText}</span>
          <Link href={footerLinkHref} className="auth-footer-link">
            {footerLinkText}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
