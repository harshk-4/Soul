'use client';

import React, { useState } from 'react';
import {
  organisationEnquirySchema,
  OrganisationEnquiryData,
} from '@/lib/validation/schemas';
import { OFFICIAL_EMAIL } from '@/lib/seo/metadata';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function OrganisationEnquiryForm() {
  const { t } = useLanguage();
  const f = t.forms.organisation;
  const v = t.forms.common.validation;

  const [formData, setFormData] = useState<OrganisationEnquiryData>({
    name: '',
    email: '',
    phone: '',
    organisation: '',
    designation: '',
    programInterest: '',
    targetAudience: '',
    groupSize: '',
    goals: '',
  });

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<keyof OrganisationEnquiryData, string>>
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
    if (errors[name as keyof OrganisationEnquiryData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const mapFieldError = (
    field: keyof OrganisationEnquiryData,
    fallback: string
  ) => {
    switch (field) {
      case 'name':
        return v.name;
      case 'email':
        return v.workEmail;
      case 'phone':
        return v.phone;
      case 'organisation':
        return v.organisation;
      case 'designation':
        return v.designation;
      case 'programInterest':
        return v.programInterest;
      case 'targetAudience':
        return v.targetAudience;
      case 'groupSize':
        return v.groupSize;
      case 'goals':
        return v.goals;
      default:
        return fallback;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const result = organisationEnquirySchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof OrganisationEnquiryData, string>> =
        {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof OrganisationEnquiryData | undefined;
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
          type: 'organisation',
          data: result.data,
          honeypot,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<keyof OrganisationEnquiryData, string>>;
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

      if (
        typeof window !== 'undefined' &&
        (
          window as unknown as {
            posthog?: {
              capture: (event: string, properties?: Record<string, unknown>) => void;
            };
          }
        ).posthog
      ) {
        (
          window as unknown as {
            posthog: {
              capture: (event: string, properties?: Record<string, unknown>) => void;
            };
          }
        ).posthog.capture('organization_enquiry_submitted', {
          programInterest: result.data.programInterest,
          targetAudience: result.data.targetAudience,
          groupSize: result.data.groupSize,
        });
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

      {/* Name & Work Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input
          id="org-name"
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
          id="org-email"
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

      {/* Phone (optional) & Organisation Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input
          id="org-phone"
          name="phone"
          type="tel"
          label={f.phoneLabel}
          autoComplete="tel"
          placeholder={f.phonePlaceholder}
          value={formData.phone || ''}
          onChange={handleChange}
          error={errors.phone}
        />
        <Input
          id="organisation"
          name="organisation"
          label={f.organisationLabel}
          required
          autoComplete="organization"
          placeholder={f.organisationPlaceholder}
          value={formData.organisation}
          onChange={handleChange}
          error={errors.organisation}
        />
      </div>

      {/* Designation / Department & Program Interest */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Input
          id="org-designation"
          name="designation"
          label={f.designationLabel}
          required
          autoComplete="organization-title"
          placeholder={f.designationPlaceholder}
          value={formData.designation}
          onChange={handleChange}
          error={errors.designation}
        />
        <Select
          id="programInterest"
          name="programInterest"
          label={f.programLabel}
          required
          placeholder={f.programPlaceholder}
          value={formData.programInterest}
          onChange={handleChange}
          error={errors.programInterest}
          options={[
            {
              value: 'Emotional Intelligence',
              label: f.programOptions['Emotional Intelligence'],
            },
            {
              value: 'Leadership Development',
              label: f.programOptions['Leadership Development'],
            },
            {
              value: 'Communication & Team Dynamics',
              label: f.programOptions['Communication & Team Dynamics'],
            },
            {
              value: 'Workplace Wellbeing',
              label: f.programOptions['Workplace Wellbeing'],
            },
          ]}
        />
      </div>

      {/* Target Audience & Estimated Group Size */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Select
          id="targetAudience"
          name="targetAudience"
          label={f.audienceLabel}
          required
          placeholder={f.audiencePlaceholder}
          value={formData.targetAudience}
          onChange={handleChange}
          error={errors.targetAudience}
          options={[
            {
              value: 'Emerging Leaders',
              label: f.audienceOptions['Emerging Leaders'],
            },
            {
              value: 'Managers & Team Leads',
              label: f.audienceOptions['Managers & Team Leads'],
            },
            {
              value: 'Senior Leadership',
              label: f.audienceOptions['Senior Leadership'],
            },
            { value: 'Whole Teams', label: f.audienceOptions['Whole Teams'] },
          ]}
        />
        <Select
          id="groupSize"
          name="groupSize"
          label={f.groupSizeLabel}
          required
          placeholder={f.groupSizePlaceholder}
          value={formData.groupSize}
          onChange={handleChange}
          error={errors.groupSize}
          options={[
            {
              value: '10 - 30 People',
              label: f.groupSizeOptions['10 - 30 People'],
            },
            {
              value: '30 - 100 People',
              label: f.groupSizeOptions['30 - 100 People'],
            },
            { value: '100+ People', label: f.groupSizeOptions['100+ People'] },
          ]}
        />
      </div>

      {/* Goals & Context */}
      <Textarea
        id="org-goals"
        name="goals"
        label={f.goalsLabel}
        required
        rows={4}
        placeholder={f.goalsPlaceholder}
        value={formData.goals}
        onChange={handleChange}
        error={errors.goals}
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

export default OrganisationEnquiryForm;
