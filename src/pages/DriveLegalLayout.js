import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './LegalPage.css';

export default function DriveLegalLayout({ title, children }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title ? `${title} | Persona Drive` : 'Persona Drive | Svarapp';

    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return (
    <main className="legal-page">
      <Link to={title ? '/pd' : '/'} className="legal-back">
        {title ? '← Persona Drive' : '← Svarapp'}
      </Link>
      <header className="legal-header">
        <h1 className="legal-title">{title || 'Persona Drive'}</h1>
        {title && <p className="legal-meta">Persona Drive</p>}
      </header>
      <div className="legal-content">{children}</div>
    </main>
  );
}
