import React from 'react';
import { Link } from 'react-router-dom';
import DriveLegalLayout from './DriveLegalLayout';

export default function DriveTerms() {
  return (
    <DriveLegalLayout title="Terms and Conditions">
      <p>These terms govern use of the Persona Drive mobile app provided by Svarapp. By creating an account or using the app, you agree to these terms.</p>

      <h2>The service</h2>
      <p>Persona Drive lets you browse vehicles and chat with AI personas based on vehicle models or generations. Guests can browse the catalogue and try limited chat. An account is needed for features such as syncing favourites and continuing beyond the guest allowance.</p>

      <h2>Vehicle information and AI answers</h2>
      <p>AI answers and catalogue details can be incomplete, outdated or wrong. Specifications vary by model year, trim and market. Verify important information with the manufacturer, the owner’s manual or a qualified professional before making a decision about buying, repairing or operating a vehicle.</p>
      <p>Persona Drive is independent of vehicle manufacturers. Links and references to third-party sources are provided for context.</p>

      <h2>Accounts and acceptable use</h2>
      <p>Email registration requires you to be at least 13. Provide accurate account details and keep your sign-in credentials secure. Contact support if you suspect someone else has accessed your account.</p>
      <p>Use the service lawfully and respect the rights of others. Do not impersonate others, submit abusive or unlawful material, interfere with the service, or use automation to evade limits. We may limit or suspend access to protect users or the service.</p>

      <h2>Privacy and account deletion</h2>
      <p>Read the <Link to="/pd/privacy">Persona Drive Privacy Policy</Link> for information about data, AI providers and your choices. You can <Link to="/pd/privacy#delete-account">delete your account</Link> through the app or request deletion by email.</p>

      <h2>Your rights and contact</h2>
      <p>These terms do not limit rights you have under applicable consumer law. For support or questions about these terms, email <a href="mailto:support@svarapp.com">support@svarapp.com</a>.</p>
    </DriveLegalLayout>
  );
}
