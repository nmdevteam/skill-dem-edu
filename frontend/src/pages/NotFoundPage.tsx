import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const NotFoundPage: React.FC = () => (
  <div className="flex min-h-screen flex-col bg-white">
    <Navbar onOpenEnquiry={() => (window.location.href = '/#enquiry')} />
    <main className="section-container flex flex-1 flex-col items-center justify-center py-24 text-center">
      <p className="font-heading text-6xl font-extrabold text-teal-primary">404</p>
      <h1 className="mt-3 font-heading text-2xl font-bold text-navy sm:text-3xl">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted">
        The page you are looking for could not be found. Return to the homepage to continue
        exploring Skill Dem.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-teal-gradient px-6 py-3 text-sm font-semibold text-white shadow-button"
      >
        Back to Home
      </Link>
    </main>
    <Footer />
  </div>
);
