import React from 'react';
import { Link } from 'react-router-dom';
import DriveLegalLayout from './DriveLegalLayout';

export default function DriveHome() {
  return (
    <DriveLegalLayout>
      <p>Explore vehicles and chat with AI personas based on real car models and generations.</p>
      <nav aria-label="Persona Drive information">
        <ul>
          <li><Link to="/pd/terms">Terms and Conditions</Link></li>
          <li><Link to="/pd/privacy">Privacy Policy</Link></li>
          <li><Link to="/pd/privacy#delete-account">Delete your account</Link></li>
        </ul>
      </nav>
      <p>Need help? Email <a href="mailto:support@svarapp.com">support@svarapp.com</a>.</p>
    </DriveLegalLayout>
  );
}
