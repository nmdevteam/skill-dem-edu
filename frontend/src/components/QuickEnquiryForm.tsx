import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import {
  EDUCATION_TYPES,
  ENQUIRY_PURPOSES,
  type EducationType,
  type EnquiryPurpose,
} from '../types';
import { ApiError, submitEnquiry } from '../services/api';

const indianMobilePattern = /^(\+91[\s-]?)?[6-9]\d{9}$/;

const PREFERRED_LOCATIONS = [
  'Kerala',
  'Karnataka (Bengaluru / Mangaluru / Manipal)',
  'Tamil Nadu (Chennai / Coimbatore / Vellore)',
  'Other Indian State',
  'Study Abroad (MBBS / Master’s)',
  'Not decided yet',
] as const;

const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  mobileNumber: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ''))
    .refine(
      (v) => indianMobilePattern.test(v),
      'Enter a valid 10-digit Indian mobile number (with or without +91).'
    ),
  educationType: z.enum(EDUCATION_TYPES, {
    errorMap: () => ({ message: 'Please select UG, PG, Diploma, or Study Abroad.' }),
  }),
  preferredLocation: z
    .string()
    .trim()
    .min(2, 'Please select your preferred study location.')
    .max(120),
  purpose: z.enum(ENQUIRY_PURPOSES, {
    errorMap: () => ({ message: 'Please select how we can help you.' }),
  }),
  courseInterest: z.string().max(120).optional(),
  message: z.string().max(1000).optional(),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: 'Please agree to the privacy consent before submitting.',
  }),
  website: z.string().optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface QuickEnquiryFormProps {
  defaultPurpose?: EnquiryPurpose;
  defaultCourse?: string;
  compact?: boolean;
  onSuccess?: (referenceId: string) => void;
}

export const QuickEnquiryForm: React.FC<QuickEnquiryFormProps> = ({
  defaultPurpose,
  defaultCourse,
  compact = false,
  onSuccess,
}) => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      email: '',
      mobileNumber: '+91 ',
      educationType: '' as EducationType,
      preferredLocation: '',
      purpose: defaultPurpose ?? 'Course Selection Guidance',
      courseInterest: defaultCourse ?? '',
      message: '',
      privacyConsent: false,
      website: '',
    },
  });

  useEffect(() => {
    if (defaultPurpose) setValue('purpose', defaultPurpose);
  }, [defaultPurpose, setValue]);

  useEffect(() => {
    if (defaultCourse) setValue('courseInterest', defaultCourse);
  }, [defaultCourse, setValue]);

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerError(null);
    try {
      const response = await submitEnquiry({
        fullName: values.fullName,
        email: values.email,
        mobileNumber: values.mobileNumber,
        educationType: values.educationType,
        preferredLocation: values.preferredLocation,
        purpose: values.purpose,
        courseInterest: values.courseInterest?.trim() || undefined,
        message: values.message?.trim() || undefined,
        privacyConsent: true,
        website: values.website || '',
      });
      setSubmittedRef(response.referenceId);
      reset({
        fullName: '',
        email: '',
        mobileNumber: '+91 ',
        educationType: '' as EducationType,
        preferredLocation: '',
        purpose: 'Course Selection Guidance',
        courseInterest: '',
        message: '',
        privacyConsent: false,
        website: '',
      });
      onSuccess?.(response.referenceId);
    } catch (error) {
      if (error instanceof ApiError) {
        setServerError(
          error.referenceId
            ? `${error.message} (Reference: ${error.referenceId})`
            : error.message
        );
      } else {
        setServerError('Unable to reach the server. Please check your connection and try again.');
      }
    }
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-mint bg-mint-light/70 p-6 text-center sm:p-8"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-primary text-white shadow-button">
          <i className="bx bx-check text-3xl" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold text-navy">
          Thank you for reaching out to Skill Dem!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-body">
          Your consultation request has been received. Our counsellor will contact you soon.
        </p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-teal-primary/30 bg-white px-4 py-2 text-sm">
          <span className="text-muted">Reference ID:</span>
          <strong className="font-mono font-bold text-teal-primary">{submittedRef}</strong>
        </div>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="text-sm font-semibold text-teal-primary underline-offset-4 hover:underline"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  const suffix = compact ? 'm' : 'p';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-hp-${suffix}`}>Website</label>
        <input
          id={`website-hp-${suffix}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <i className="bx bx-error-circle mt-0.5 shrink-0 text-lg" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`fullName-${suffix}`} className="mb-1.5 block text-sm font-semibold text-navy">
            Full Name <span className="text-teal-primary">*</span>
          </label>
          <input
            id={`fullName-${suffix}`}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/70 transition focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint ${
              errors.fullName ? 'border-red-400' : 'border-line'
            }`}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor={`email-${suffix}`} className="mb-1.5 block text-sm font-semibold text-navy">
            Email Address <span className="text-teal-primary">*</span>
          </label>
          <input
            id={`email-${suffix}`}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/70 transition focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint ${
              errors.email ? 'border-red-400' : 'border-line'
            }`}
            {...register('email')}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`mobile-${suffix}`} className="mb-1.5 block text-sm font-semibold text-navy">
            Mobile Number (+91) <span className="text-teal-primary">*</span>
          </label>
          <input
            id={`mobile-${suffix}`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/70 transition focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint ${
              errors.mobileNumber ? 'border-red-400' : 'border-line'
            }`}
            {...register('mobileNumber')}
          />
          {errors.mobileNumber && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.mobileNumber.message}</p>
          )}
        </div>

        <div>
          <label htmlFor={`eduType-${suffix}`} className="mb-1.5 block text-sm font-semibold text-navy">
            Education Type <span className="text-teal-primary">*</span>
          </label>
          <select
            id={`eduType-${suffix}`}
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-navy transition focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint ${
              errors.educationType ? 'border-red-400' : 'border-line'
            }`}
            {...register('educationType')}
          >
            <option value="">Select UG / PG / Diploma</option>
            {EDUCATION_TYPES.map((edu) => (
              <option key={edu} value={edu}>
                {edu}
              </option>
            ))}
          </select>
          {errors.educationType && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.educationType.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`location-${suffix}`} className="mb-1.5 block text-sm font-semibold text-navy">
            Preferred Location <span className="text-teal-primary">*</span>
          </label>
          <select
            id={`location-${suffix}`}
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-navy transition focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint ${
              errors.preferredLocation ? 'border-red-400' : 'border-line'
            }`}
            {...register('preferredLocation')}
          >
            <option value="">Select preferred location</option>
            {PREFERRED_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          {errors.preferredLocation && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.preferredLocation.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`purpose-${suffix}`} className="mb-1.5 block text-sm font-semibold text-navy">
            How Can We Help? <span className="text-teal-primary">*</span>
          </label>
          <select
            id={`purpose-${suffix}`}
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-navy transition focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint ${
              errors.purpose ? 'border-red-400' : 'border-line'
            }`}
            {...register('purpose')}
          >
            {ENQUIRY_PURPOSES.map((purpose) => (
              <option key={purpose} value={purpose}>
                {purpose}
              </option>
            ))}
          </select>
          {errors.purpose && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.purpose.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`course-${suffix}`} className="mb-1.5 block text-sm font-semibold text-navy">
          Course or University Interest <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id={`course-${suffix}`}
          type="text"
          placeholder="e.g., BSc Nursing, MBBS, B.Tech, or university name"
          className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/70 transition focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint"
          {...register('courseInterest')}
        />
      </div>

      {!compact && (
        <div>
          <label htmlFor="message-p" className="mb-1.5 block text-sm font-semibold text-navy">
            Additional Notes <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="message-p"
            rows={3}
            placeholder="Share your questions or preferred time to connect..."
            className="w-full resize-none rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-navy placeholder:text-muted/70 transition focus:border-teal-primary focus:outline-none focus:ring-2 focus:ring-mint"
            {...register('message')}
          />
        </div>
      )}

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-body">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-line text-teal-primary accent-[#159B83]"
            {...register('privacyConsent')}
          />
          <span>
            I agree to share these details so Skill Dem can contact me regarding my education
            guidance request in accordance with the{' '}
            <Link to="/privacy-policy" className="font-semibold text-teal-primary underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.privacyConsent.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-button transition hover:-translate-y-0.5 hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <i className="bx bx-loader-alt animate-spin text-lg" aria-hidden="true" />
            Sending Request...
          </>
        ) : (
          <>
            Request Free Guidance
            <i className="bx bx-right-arrow-alt text-lg" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
};
