import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { isFirebaseConfigured } from '../config/firebase';
import { ApiError, adminLogin } from '../services/api';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await adminLogin(email.trim(), password);
      navigate('/admin', { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to sign in right now. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-mint-gradient px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-line bg-white p-8 shadow-card">
        <div className="mb-6 flex flex-col items-center text-center">
          <BrandLogo size="lg" subtitle="Enquiry Portal" />
          <h1 className="mt-5 font-heading text-2xl font-bold text-navy">Admin Sign In</h1>
          <p className="mt-1 text-sm text-muted">
            Authorised Skill Dem staff access via Firebase Authentication.
          </p>
        </div>

        {!isFirebaseConfigured && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800">
            <strong>Firebase Setup Required:</strong> Add your <code>VITE_FIREBASE_*</code> keys
            to <code>frontend/.env.local</code> (or Cloudflare Pages environment variables) to
            enable live staff sign-in and enquiry storage.
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <i className="bx bx-error-circle mt-0.5 text-lg shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-semibold text-navy">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@yourdomain.com"
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-semibold text-navy">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-button transition hover:opacity-95 disabled:opacity-70"
          >
            {loading ? (
              <>
                <i className="bx bx-loader-alt animate-spin text-lg" aria-hidden="true" />
                Signing In...
              </>
            ) : (
              <>
                Sign In to Dashboard
                <i className="bx bx-log-in text-lg" aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-xs font-semibold text-teal-primary hover:underline">
            ← Return to Skill Dem Website
          </Link>
        </div>
      </div>
    </div>
  );
};
