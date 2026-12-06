'use client';

import React, { useState } from 'react';
import { schoolEnquirySchema, SchoolEnquiryData } from '@/lib/validation/schemas';
import { OFFICIAL_EMAIL } from '@/lib/seo/metadata';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function SchoolEnquiryForm() {
  const { t } = useLanguage();
  const f = t.forms.school;
  const v = t.forms.common.validation;

  const [formData, setFormData] = useState<SchoolEnquiryData>({
    name: '',
    institution: '',
    role: '',
    email: '',
    phone: '',
    targetCohort: '',
    cohortSize: '',
    message: '',
  });

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<keyof SchoolEnquiryData, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitError(null);
    if (errors[name as keyof SchoolEnquiryData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const mapFieldError = (field: keyof SchoolEnquiryData, fallback: string) => {
    switch (field) {
      case 'name':
        return v.name;
      case 'institution':
        return v.institution;
      case 'role':
        return v.designation;
      case 'email':
        return v.institutionalEmail;
      case 'phone':
        return v.phone;
      case 'targetCohort':
        return v.targetAudience;
      case 'cohortSize':
        return v.cohortSize;
      case 'message':
        return v.institutionalGoals;
      default:
        return fallback;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const result = schoolEnquirySchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof SchoolEnquiryData, string>> = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof SchoolEnquiryData | undefined;
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = mapFieldError(key, issue.message);
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'school',
          data: result.data,
          honeypot,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<keyof SchoolEnquiryData, string>>;
      } | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload?.error ||
            `${f.submitErrorFallback} ${OFFICIAL_EMAIL} ${f.directlySuffix}`
        );
        return;
      }

      setIsSubmitted(true);
    } catch {
      setSubmitError(
        `${f.networkError} ${OFFICIAL_EMAIL} ${f.directlySuffix}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div
        role="status"
        className="bg-surface-alt border border-border-alt rounded-xl p-8 lg:p-12 text-center space-y-4 animate-in fade-in-50 duration-300"
      >
        <div className="w-12 h-12 rounded-full bg-sage/20 text-forest mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6 text-forest" />
        </div>
        <h3 className="font-serif text-headline-md text-primary font-normal">
          {f.successTitle}
        </h3>
        <p className="font-sans text-body-md text-on-surface-variant max-w-md mx-auto leading-relaxed">
          {f.successBody}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-lg bg-error-container/50 border border-error/40 text-on-error-container text-sm font-sans"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-error" />
          <div className="space-y-1">
            <p>{submitError}</p>
            <a
              href={`mailto:${OFFICIAL_EMAIL}`}
              className="inline-block font-semibold underline underline-offset-2 hover:opacity-80"
            >
              {t.forms.common.emailLinkPrefix} {OFFICIAL_EMAIL}
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input
          id="school-name"
          name="name"
          label={f.nameLabel}
          required
          autoComplete="name"
          placeholder={f.namePlaceholder}
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          id="school-email"
          name="email"
          type="email"
          label={f.emailLabel}
          required
          autoComplete="email"
          placeholder={f.emailPlaceholder}
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input
          id="institution"
          name="institution"
          label={f.institutionLabel}
          required
          autoComplete="organization"
          placeholder={f.institutionPlaceholder}
          value={formData.institution}
          onChange={handleChange}
          error={errors.institution}
        />
        <Input
          id="school-role"
          name="role"
          label={f.roleLabel}
          required
          autoComplete="organization-title"
          placeholder={f.rolePlaceholder}
          value={formData.role}
          onChange={handleChange}
          error={errors.role}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Select
          id="targetCohort"
          name="targetCohort"
          label={f.cohortLabel}
          required
          placeholder={f.cohortPlaceholder}
          value={formData.targetCohort}
          onChange={handleChange}
          error={errors.targetCohort}
          options={[
            {
              value: 'undergraduate-students',
              label: f.cohortOptions['undergraduate-students'],
            },
            {
              value: 'high-school-seniors',
              label: f.cohortOptions['high-school-seniors'],
            },
            {
              value: 'faculty-educators',
              label: f.cohortOptions['faculty-educators'],
            },
            {
              value: 'institutional-leadership',
              label: f.cohortOptions['institutional-leadership'],
            },
          ]}
        />
        <Select
          id="school-cohortSize"
          name="cohortSize"
          label={f.sizeLabel}
          required
          placeholder={f.sizePlaceholder}
          value={formData.cohortSize}
          onChange={handleChange}
          error={errors.cohortSize}
          options={[
            { value: '20-50', label: f.sizeOptions['20-50'] },
            { value: '50-150', label: f.sizeOptions['50-150'] },
            { value: '150+', label: f.sizeOptions['150+'] },
          ]}
        />
      </div>

      <Textarea
        id="school-message"
        name="message"
        label={f.messageLabel}
        required
        rows={4}
        placeholder={f.messagePlaceholder}
        value={formData.message}
        onChange={handleChange}
        error={errors.message}
      />

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto sm:min-w-[220px] rounded-lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? t.forms.common.submitting : t.forms.common.discussProgram}
        </Button>
      </div>
    </form>
  );
}

export default SchoolEnquiryForm;
