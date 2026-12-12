import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import DriveLegalLayout from './DriveLegalLayout';

export default function DrivePrivacy() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#delete-account') {
      document.getElementById('delete-account')?.scrollIntoView();
    }
  }, [hash]);

  return (
    <DriveLegalLayout title="Privacy Policy">
      <p>Svarapp operates Persona Drive. This policy explains how we handle information when you browse vehicles, create an account or use AI chat.</p>

      <h2>What we collect and why</h2>
      <ul>
        <li><strong>Account and profile.</strong> Supabase handles sign-in and account security. Account information includes your email address and authentication details. Email registration asks for your date of birth to check eligibility. We store profile details you provide, saved vehicles, and records of your terms acceptance and AI consent so your preferences work across devices.</li>
        <li><strong>Guest use and service limits.</strong> You can browse the catalogue without an account. For guest chat, the app stores a random guest identifier on your device, and the server uses it to track the chat allowance. For signed-in chat, the service records usage linked to your account, including request counts, token counts and whether sources were used. It uses these records to operate the service, manage costs and enforce limits.</li>
        <li><strong>Chats and searches.</strong> Our backend processes chat messages, recent conversation context and vehicle details to generate replies. The app asks for consent before AI chat. Please avoid including personal or sensitive information in your questions.</li>
        <li><strong>Support and logs.</strong> If you contact us, we use your message and contact details to respond. Technical and security logs help us investigate errors and protect the service.</li>
      </ul>

      <h2>Service providers</h2>
      <ul>
        <li><strong>Supabase</strong> provides authentication, data storage and backend hosting. If you use a social sign-in option, that provider authenticates you and sends the information needed to identify your account.</li>
        <li><strong>Brevo</strong> delivers account emails such as verification and password recovery. It receives the email address and message needed to deliver them.</li>
        <li><strong>Google Gemini</strong> receives your chat question, relevant conversation context, and vehicle and market details to generate a reply.</li>
        <li><strong>ScrapingDog</strong> receives a search query derived from your question and vehicle context when the app uses web search.</li>
      </ul>

      <h2>Retention</h2>
      <p>Persona Drive does not keep a saved chat transcript in its database. We may cache public search results for reuse, and we keep account records and usage information as needed to provide the service and manage limits. Service providers may keep data under their own applicable retention settings.</p>

      <h2 id="delete-account">Delete your Persona Drive account</h2>
      <p>In the app, open your profile and choose <strong>Delete account</strong>. You can also <a href="mailto:support@svarapp.com?subject=Persona%20Drive%20account%20deletion">email a deletion request</a> from the email address on your account. We may need to verify that the account belongs to you. Please never send your password.</p>
      <p>Account deletion removes your sign-in, profile, saved vehicles and linked usage records from Drive’s active account database. Provider logs, backups and support records follow their applicable retention schedules.</p>

      <h2>Privacy choices and contact</h2>
      <p>You can use the catalogue without starting AI chat. To ask about your data, withdraw an earlier choice or exercise a privacy right, email <a href="mailto:support@svarapp.com">support@svarapp.com</a>.</p>
    </DriveLegalLayout>
  );
}
