import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import {
  ApiError,
  adminLogout,
  downloadEnquiriesCsv,
  fetchAdminEnquiries,
  fetchAdminMe,
  fetchAdminStats,
  updateAdminEnquiry,
  type AdminProfile,
} from '../services/api';
import {
  ENQUIRY_PURPOSES,
  ENQUIRY_STATUSES,
  type EnquiryRecord,
  type EnquiryStats,
  type EnquiryStatus,
} from '../types';

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  New: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Contacted: 'bg-sky-100 text-sky-800 border-sky-200',
  'In Progress': 'bg-amber-100 text-amber-800 border-amber-200',
  Completed: 'bg-teal-100 text-teal-800 border-teal-200',
  Closed: 'bg-slate-100 text-slate-700 border-slate-200',
};

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [stats, setStats] = useState<EnquiryStats | null>(null);
  const [items, setItems] = useState<EnquiryRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [purpose, setPurpose] = useState('');
  const [status, setStatus] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  // Selected drawer item
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [editStatus, setEditStatus] = useState<EnquiryStatus>('New');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setError(null);
    try {
      const [me, st, list] = await Promise.all([
        fetchAdminMe(),
        fetchAdminStats(),
        fetchAdminEnquiries({ search, purpose, status, fromDate, toDate }),
      ]);
      setAdmin(me);
      setStats(st);
      setItems(list.items);
      setTotal(list.total);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        navigate('/admin/login', { replace: true });
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to load enquiries.');
    } finally {
      setLoading(false);
    }
  }, [navigate, search, purpose, status, fromDate, toDate]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const openDetails = (record: EnquiryRecord) => {
    setSelected(record);
    setEditStatus(record.status);
    setEditNotes(record.notes ?? '');
  };

  const handleSaveUpdate = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const updated = await updateAdminEnquiry(selected.id, {
        status: editStatus,
        notes: editNotes.trim() || null,
      });
      setSelected(updated);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update enquiry.');
    } finally {
      setSaving(false);
    }
  };

  const handleExport = async () => {
    try {
      await downloadEnquiriesCsv({ search, purpose, status });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed.');
    }
  };

  const handleLogout = async () => {
    await adminLogout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-mint-soft/70">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="section-container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/">
              <BrandLogo size="sm" subtitle="Admin Dashboard" />
            </Link>
          </div>
          <div className="flex items-center gap-3">
            {admin && (
              <span className="hidden text-xs font-medium text-muted sm:inline">
                Signed in as <strong className="text-navy">{admin.name}</strong>
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-navy transition hover:border-teal-primary hover:text-teal-primary"
            >
              <i className="bx bx-log-out text-base" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="section-container py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">
              Enquiry Management
            </h1>
            <p className="mt-1 text-sm text-muted">
              Review, filter, update statuses, and export submitted student enquiries.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-button transition hover:opacity-95"
          >
            <i className="bx bx-download text-lg" aria-hidden="true" />
            Export CSV
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Stats Cards */}
        {stats && (
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Total Enquiries
              </p>
              <p className="mt-2 font-heading text-3xl font-extrabold text-navy">{stats.total}</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">New</p>
              <p className="mt-2 font-heading text-3xl font-extrabold text-emerald-700">
                {stats.newCount}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
                Contacted
              </p>
              <p className="mt-2 font-heading text-3xl font-extrabold text-sky-700">
                {stats.contactedCount}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-primary">
                Completed
              </p>
              <p className="mt-2 font-heading text-3xl font-extrabold text-teal-primary">
                {stats.completedCount}
              </p>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="mt-6 grid gap-3 rounded-2xl border border-line bg-white p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, ref..."
            className="rounded-xl border border-line bg-mint-soft/40 px-3.5 py-2 text-sm text-navy focus:border-teal-primary focus:bg-white focus:outline-none"
          />
          <select
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="rounded-xl border border-line bg-mint-soft/40 px-3.5 py-2 text-sm text-navy focus:border-teal-primary focus:bg-white focus:outline-none"
          >
            <option value="">All Purposes</option>
            {ENQUIRY_PURPOSES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-line bg-mint-soft/40 px-3.5 py-2 text-sm text-navy focus:border-teal-primary focus:bg-white focus:outline-none"
          >
            <option value="">All Statuses</option>
            {ENQUIRY_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            aria-label="From date"
            className="rounded-xl border border-line bg-mint-soft/40 px-3.5 py-2 text-sm text-navy focus:border-teal-primary focus:bg-white focus:outline-none"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            aria-label="To date"
            className="rounded-xl border border-line bg-mint-soft/40 px-3.5 py-2 text-sm text-navy focus:border-teal-primary focus:bg-white focus:outline-none"
          />
        </div>

        {/* Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-line bg-mint-soft/70 text-xs font-semibold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3.5">Reference</th>
                  <th className="px-4 py-3.5">Student / Parent</th>
                  <th className="px-4 py-3.5">Purpose</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Submitted</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-muted">
                      Loading enquiries...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-muted">
                      No enquiries match your current filters.
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr key={item.id} className="transition hover:bg-mint-soft/40">
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-teal-primary">
                        {item.referenceId}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-navy">{item.fullName}</p>
                        <p className="text-xs text-muted">{item.email}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-body">
                        <p>{item.purpose}</p>
                        {item.courseInterest && (
                          <p className="mt-0.5 text-muted">Course: {item.courseInterest}</p>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            STATUS_BADGE[item.status]
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-muted">
                        {new Date(item.createdAt).toLocaleString('en-IN', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => openDetails(item)}
                          className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-navy transition hover:border-teal-primary hover:text-teal-primary"
                        >
                          View / Edit
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="border-t border-line bg-mint-soft/30 px-4 py-3 text-xs text-muted">
            Showing {items.length} of {total} enquiries
          </div>
        </div>
      </main>

      {/* Details Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          <div
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-navy/40 backdrop-blur-sm"
          />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="font-mono text-xs font-bold text-teal-primary">
                  {selected.referenceId}
                </p>
                <h2 id="drawer-title" className="mt-1 font-heading text-xl font-bold text-navy">
                  {selected.fullName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-navy hover:bg-mint-soft"
              >
                <i className="bx bx-x text-2xl" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase text-muted">Email</p>
                <p className="font-medium text-navy">{selected.email}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-muted">Mobile</p>
                <p className="font-medium text-navy">{selected.mobileNumber}</p>
              </div>
              {selected.educationType && (
                <div>
                  <p className="text-xs font-semibold uppercase text-muted">Education Type</p>
                  <p className="font-medium text-navy">{selected.educationType}</p>
                </div>
              )}
              {selected.preferredLocation && (
                <div>
                  <p className="text-xs font-semibold uppercase text-muted">Preferred Location</p>
                  <p className="font-medium text-navy">{selected.preferredLocation}</p>
                </div>
              )}
              <div>
                <p className="text-xs font-semibold uppercase text-muted">Purpose</p>
                <p className="font-medium text-navy">{selected.purpose}</p>
              </div>
              {selected.courseInterest && (
                <div>
                  <p className="text-xs font-semibold uppercase text-muted">Course Interest</p>
                  <p className="font-medium text-navy">{selected.courseInterest}</p>
                </div>
              )}
              {selected.message && (
                <div>
                  <p className="text-xs font-semibold uppercase text-muted">Message</p>
                  <p className="rounded-xl bg-mint-soft/70 p-3 text-xs leading-relaxed text-body">
                    {selected.message}
                  </p>
                </div>
              )}

              <div className="border-t border-line pt-4">
                <label htmlFor="edit-status" className="mb-1.5 block text-xs font-semibold uppercase text-muted">
                  Update Status
                </label>
                <select
                  id="edit-status"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as EnquiryStatus)}
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-medium text-navy focus:border-teal-primary focus:outline-none"
                >
                  {ENQUIRY_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="edit-notes" className="mb-1.5 block text-xs font-semibold uppercase text-muted">
                  Internal Notes
                </label>
                <textarea
                  id="edit-notes"
                  rows={4}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Record consultation summary or follow-up plan..."
                  className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-navy focus:border-teal-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-auto flex gap-3 border-t border-line pt-5">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex-1 rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-navy hover:bg-mint-soft"
              >
                Close
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSaveUpdate}
                className="flex-1 rounded-full bg-teal-gradient px-4 py-2.5 text-sm font-semibold text-white shadow-button disabled:opacity-70"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
