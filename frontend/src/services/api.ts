import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { get, push, ref, set, update } from 'firebase/database';
import {
  getFirebaseAuth,
  getFirebaseDatabase,
  isFirebaseConfigured,
} from '../config/firebase';
import type {
  EducationType,
  EnquiryPurpose,
  EnquiryRecord,
  EnquiryStats,
  EnquiryStatus,
} from '../types';

export class ApiError extends Error {
  status: number;
  fieldErrors?: Record<string, string[]>;
  referenceId?: string;

  constructor(
    message: string,
    status = 500,
    fieldErrors?: Record<string, string[]>,
    referenceId?: string
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
    this.referenceId = referenceId;
  }
}

export interface SubmitEnquiryPayload {
  fullName: string;
  email: string;
  mobileNumber: string;
  educationType: EducationType;
  preferredLocation: string;
  purpose: EnquiryPurpose;
  courseInterest?: string;
  message?: string;
  privacyConsent: true;
  website?: string;
}

export interface SubmitEnquiryResponse {
  referenceId: string;
  status?: EnquiryStatus;
  submittedAt?: string;
  message: string;
}

export interface AdminProfile {
  id: string;
  name: string;
  email: string;
  role: 'admin';
  lastLoginAt?: string | null;
}

const generateReferenceId = (): string => {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomBytes = new Uint8Array(3);
  crypto.getRandomValues(randomBytes);
  const randomHex = Array.from(randomBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  return `SD-${datePart}-${randomHex}`;
};

const normalizeIndianMobile = (raw: string): string => {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91${digits.slice(2)}`;
  }
  if (digits.length === 10) {
    return `+91${digits}`;
  }
  return raw.trim();
};

const sanitizeText = (value: string): string => {
  return Array.from(value)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code >= 32 && code !== 127;
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
};

const ensureConfigured = (): void => {
  if (!isFirebaseConfigured) {
    throw new ApiError(
      'Firebase is not configured yet. Add your VITE_FIREBASE_* environment variables to enable live enquiry submission and staff login.',
      503
    );
  }
};

export const submitEnquiry = async (
  payload: SubmitEnquiryPayload
): Promise<SubmitEnquiryResponse> => {
  // Honeypot anti-spam check
  if (payload.website && payload.website.trim().length > 0) {
    return {
      referenceId: 'SD-RECEIVED',
      message:
        'Thank you for contacting Skill Dem! Your enquiry has been received successfully. Our team will contact you soon.',
    };
  }

  ensureConfigured();

  const db = getFirebaseDatabase();
  const enquiriesRef = ref(db, 'enquiries');
  const newRef = push(enquiriesRef);
  const now = new Date().toISOString();
  const referenceId = generateReferenceId();

  const record: Omit<EnquiryRecord, 'id'> = {
    referenceId,
    fullName: sanitizeText(payload.fullName),
    email: sanitizeText(payload.email).toLowerCase(),
    mobileNumber: normalizeIndianMobile(payload.mobileNumber),
    educationType: payload.educationType,
    preferredLocation: sanitizeText(payload.preferredLocation).slice(0, 120),
    purpose: payload.purpose,
    courseInterest: payload.courseInterest ? sanitizeText(payload.courseInterest).slice(0, 120) : null,
    message: payload.message ? sanitizeText(payload.message).slice(0, 1000) : null,
    privacyConsent: true,
    status: 'New',
    notes: null,
    createdAt: now,
    updatedAt: now,
  };

  try {
    await set(newRef, record);
    return {
      referenceId,
      status: 'New',
      submittedAt: now,
      message:
        'Thank you for contacting Skill Dem! Your enquiry has been received successfully. Our team will contact you soon.',
    };
  } catch (error) {
    console.error('[firebase] Enquiry write failed:', error);
    throw new ApiError(
      'Unable to save your enquiry right now. Please check your connection and try again.',
      500
    );
  }
};

const mapUserToAdmin = (user: User): AdminProfile => ({
  id: user.uid,
  name: user.displayName || user.email?.split('@')[0] || 'Skill Dem Admin',
  email: user.email || '',
  role: 'admin',
  lastLoginAt: user.metadata.lastSignInTime || null,
});

export const adminLogin = async (
  email: string,
  password: string
): Promise<{ admin: AdminProfile }> => {
  ensureConfigured();
  const auth = getFirebaseAuth();

  try {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    return { admin: mapUserToAdmin(credential.user) };
  } catch (error) {
    const code = (error as { code?: string })?.code || '';
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found'
    ) {
      throw new ApiError('Invalid email or password.', 401);
    }
    if (code === 'auth/too-many-requests') {
      throw new ApiError('Too many failed attempts. Please wait a few minutes and try again.', 429);
    }
    throw new ApiError('Sign-in failed. Please verify your Firebase Auth configuration.', 500);
  }
};

export const adminLogout = async (): Promise<void> => {
  if (!isFirebaseConfigured) return;
  const auth = getFirebaseAuth();
  await signOut(auth).catch(() => undefined);
};

export const fetchAdminMe = async (): Promise<AdminProfile> => {
  ensureConfigured();
  const auth = getFirebaseAuth();

  return new Promise<AdminProfile>((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      if (!user) {
        reject(new ApiError('Not authenticated', 401));
      } else {
        resolve(mapUserToAdmin(user));
      }
    });
  });
};

const loadAllEnquiriesRaw = async (): Promise<EnquiryRecord[]> => {
  ensureConfigured();
  const db = getFirebaseDatabase();
  const snapshot = await get(ref(db, 'enquiries'));
  if (!snapshot.exists()) return [];

  const raw = snapshot.val() as Record<string, Partial<EnquiryRecord>>;
  const items: EnquiryRecord[] = Object.entries(raw).map(([id, value]) => ({
    id,
    referenceId: String(value.referenceId || id),
    fullName: String(value.fullName || ''),
    email: String(value.email || ''),
    mobileNumber: String(value.mobileNumber || ''),
    educationType: (value.educationType as EducationType) || null,
    preferredLocation: value.preferredLocation ? String(value.preferredLocation) : null,
    purpose: (value.purpose || 'Other') as EnquiryPurpose,
    courseInterest: value.courseInterest ? String(value.courseInterest) : null,
    message: value.message ? String(value.message) : null,
    privacyConsent: Boolean(value.privacyConsent),
    status: (value.status || 'New') as EnquiryStatus,
    notes: value.notes ? String(value.notes) : null,
    createdAt: value.createdAt ? String(value.createdAt) : new Date().toISOString(),
    updatedAt: value.updatedAt ? String(value.updatedAt) : new Date().toISOString(),
  }));

  items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return items;
};

export const fetchAdminStats = async (): Promise<EnquiryStats> => {
  try {
    const items = await loadAllEnquiriesRaw();
    const stats: EnquiryStats = {
      total: items.length,
      newCount: 0,
      contactedCount: 0,
      inProgressCount: 0,
      completedCount: 0,
      closedCount: 0,
    };
    for (const item of items) {
      if (item.status === 'New') stats.newCount += 1;
      else if (item.status === 'Contacted') stats.contactedCount += 1;
      else if (item.status === 'In Progress') stats.inProgressCount += 1;
      else if (item.status === 'Completed') stats.completedCount += 1;
      else if (item.status === 'Closed') stats.closedCount += 1;
    }
    return stats;
  } catch (error) {
    const code = (error as { code?: string })?.code || '';
    if (code === 'PERMISSION_DENIED' || /permission.denied/i.test(String(error))) {
      throw new ApiError('Permission denied. Please sign in with an authorised staff account.', 401);
    }
    throw new ApiError('Could not load statistics from Firebase Realtime Database.', 500);
  }
};

export const fetchAdminEnquiries = async (params: {
  search?: string;
  purpose?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
}): Promise<{ items: EnquiryRecord[]; total: number }> => {
  try {
    let items = await loadAllEnquiriesRaw();

    if (params.search?.trim()) {
      const q = params.search.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.fullName.toLowerCase().includes(q) ||
          item.email.toLowerCase().includes(q) ||
          item.referenceId.toLowerCase().includes(q) ||
          item.mobileNumber.includes(q)
      );
    }
    if (params.purpose) {
      items = items.filter((item) => item.purpose === params.purpose);
    }
    if (params.status) {
      items = items.filter((item) => item.status === params.status);
    }
    if (params.fromDate) {
      const fromTime = new Date(params.fromDate).getTime();
      if (!Number.isNaN(fromTime)) {
        items = items.filter((item) => new Date(item.createdAt).getTime() >= fromTime);
      }
    }
    if (params.toDate) {
      const toTime = new Date(params.toDate).getTime();
      if (!Number.isNaN(toTime)) {
        items = items.filter((item) => new Date(item.createdAt).getTime() <= toTime + 86400000);
      }
    }

    return { items, total: items.length };
  } catch (error) {
    const code = (error as { code?: string })?.code || '';
    if (code === 'PERMISSION_DENIED' || /permission.denied/i.test(String(error))) {
      throw new ApiError('Permission denied. Please sign in again.', 401);
    }
    throw new ApiError('Could not load enquiries from Firebase Realtime Database.', 500);
  }
};

export const updateAdminEnquiry = async (
  id: string,
  payload: { status?: EnquiryStatus; notes?: string | null }
): Promise<EnquiryRecord> => {
  ensureConfigured();
  const db = getFirebaseDatabase();
  const targetRef = ref(db, `enquiries/${id}`);
  const now = new Date().toISOString();

  await update(targetRef, {
    ...(payload.status ? { status: payload.status } : {}),
    ...(payload.notes !== undefined ? { notes: payload.notes ? sanitizeText(payload.notes).slice(0, 2000) : null } : {}),
    updatedAt: now,
  });

  const snap = await get(targetRef);
  if (!snap.exists()) {
    throw new ApiError('Enquiry not found.', 404);
  }
  const value = snap.val() as Partial<EnquiryRecord>;
  return {
    id,
    referenceId: String(value.referenceId || id),
    fullName: String(value.fullName || ''),
    email: String(value.email || ''),
    mobileNumber: String(value.mobileNumber || ''),
    educationType: (value.educationType as EducationType) || null,
    preferredLocation: value.preferredLocation ? String(value.preferredLocation) : null,
    purpose: (value.purpose || 'Other') as EnquiryPurpose,
    courseInterest: value.courseInterest ? String(value.courseInterest) : null,
    message: value.message ? String(value.message) : null,
    privacyConsent: Boolean(value.privacyConsent),
    status: (value.status || 'New') as EnquiryStatus,
    notes: value.notes ? String(value.notes) : null,
    createdAt: value.createdAt ? String(value.createdAt) : now,
    updatedAt: value.updatedAt ? String(value.updatedAt) : now,
  };
};

const csvEscape = (value: string | null | undefined): string => {
  const safe = value ?? '';
  const neutralized = /^[=+\-@\t\r]/.test(safe) ? `'${safe}` : safe;
  return `"${neutralized.replace(/"/g, '""')}"`;
};

export const downloadEnquiriesCsv = async (params: {
  search?: string;
  purpose?: string;
  status?: string;
}): Promise<void> => {
  const { items } = await fetchAdminEnquiries(params);
  const headers = [
    'Reference ID',
    'Full Name',
    'Email',
    'Mobile Number',
    'Education Type',
    'Preferred Location',
    'Purpose',
    'Course Interest',
    'Status',
    'Message',
    'Notes',
    'Submitted At',
    'Updated At',
  ];
  const rows = items.map((item) =>
    [
      item.referenceId,
      item.fullName,
      item.email,
      item.mobileNumber,
      item.educationType,
      item.preferredLocation,
      item.purpose,
      item.courseInterest,
      item.status,
      item.message,
      item.notes,
      item.createdAt,
      item.updatedAt,
    ]
      .map(csvEscape)
      .join(',')
  );

  const csv = [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `skill-dem-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};
