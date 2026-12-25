'use client';

import React, { useState } from 'react';
import { OFFICIAL_EMAIL } from '@/lib/seo/metadata';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import { CheckCircle2, AlertCircle, Loader2, Sparkles, ShieldCheck, Calendar, Check } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import {
  QUIET_BLOOM_ROOM_OPTIONS,
  convertUsdToInr,
  formatInr,
} from '@/lib/retreat/pricing';

interface QuietBloomFormState {
  name: string;
  email: string;
  phone: string;
  age: string;
  residence: string;
  accommodation: 'Yes' | 'No';
  roomPreference: 'Twin sharing (US$600 + 12% GST)' | 'Private room (US$750 + 12% GST)';
  transportation: boolean;
  dietary: string;
  medical: string;
  emergencyContact: string;
  intention: string;
  consent: boolean;
}

export function QuietBloomRegistrationForm() {
  const { t } = useLanguage();
  const f = t.forms.quietBloom;

  const [formData, setFormData] = useState<QuietBloomFormState>({
    name: '',
    email: '',
    phone: '',
    age: '',
    residence: '',
    accommodation: 'Yes',
    roomPreference: 'Twin sharing (US$600 + 12% GST)',
    transportation: false,
    dietary: '',
    medical: '',
    emergencyContact: '',
    intention: '',
    consent: false,
  });

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof QuietBloomFormState, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [registrationMeta, setRegistrationMeta] = useState<{
    duplicate?: boolean;
    googleFormsSynced?: boolean;
    syncError?: string;
    message?: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    setSubmitError(null);
    if (errors[name as keyof QuietBloomFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof QuietBloomFormState, string>> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = f.validation.name;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = f.validation.email;
    }

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim() || phoneDigits.length < 7) {
      newErrors.phone = f.validation.phone;
    }

    if (!formData.age.trim()) {
      newErrors.age = f.validation.age;
    }

    if (!formData.residence.trim() || formData.residence.trim().length < 2) {
      newErrors.residence = f.validation.residence;
    }

    if (!formData.emergencyContact.trim() || formData.emergencyContact.trim().length < 3) {
      newErrors.emergencyContact = f.validation.emergencyContact;
    }

    if (!formData.intention.trim() || formData.intention.trim().length < 10) {
      newErrors.intention = f.validation.intention;
    }

    if (!formData.consent) {
      newErrors.consent = f.validation.consent;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const isValid = validateForm();
    if (!isValid) {
      return;
    }

    setIsSubmitting(true);
    const requestPayload = {
      type: 'retreat',
      data: {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        age: formData.age.trim(),
        residence: formData.residence.trim(),
        accommodation: formData.accommodation,
        transportation: formData.transportation,
        dietary: formData.dietary.trim() || 'None specified',
        medical: formData.medical.trim() || 'None specified',
        emergencyContact: formData.emergencyContact.trim(),
        intention: formData.intention.trim(),
        consent: formData.consent,
        preferredSeason: '12–17 February 2027 · Dharamshala',
        roomPreference: formData.roomPreference,
      },
      honeypot,
    };

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestPayload),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        message?: string;
        code?: string;
        duplicate?: boolean;
        googleFormsSynced?: boolean;
        syncError?: string;
        fieldErrors?: Record<string, string>;
      } | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setErrors((prev) => ({
            ...prev,
            ...payload.fieldErrors,
          }));
        }

        const specificError =
          payload?.fieldErrors && Object.keys(payload.fieldErrors).length > 0
            ? `${f.reviewFieldsPrefix} ${Object.values(payload.fieldErrors).join('; ')}`
            : payload?.error || payload?.message;

        setSubmitError(
          specificError ||
            `${f.submitErrorFallback} ${OFFICIAL_EMAIL} ${f.directlySuffix}`
        );
        return;
      }

      setRegistrationMeta({
        duplicate: payload.duplicate,
        googleFormsSynced: payload.googleFormsSynced,
        syncError: payload.syncError,
        message: payload.message,
      });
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
    const isSynced = registrationMeta?.googleFormsSynced === true;
    const isDuplicate = registrationMeta?.duplicate === true;

    return (
      <div
        role="status"
        className="bg-surface-alt border border-border-alt rounded-2xl p-8 sm:p-10 lg:p-12 text-center space-y-4 animate-in fade-in-50 duration-300 shadow-sm"
      >
        <div className="w-14 h-14 rounded-full bg-secondary-fixed/50 text-secondary mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7 text-secondary" />
        </div>
        <h3 className="font-serif text-[24px] sm:text-headline-md text-primary font-normal leading-snug">
          {isDuplicate ? f.successDuplicateTitle : f.successTitle}
        </h3>
        <p className="font-sans text-body-md text-on-surface-variant max-w-lg mx-auto leading-relaxed">
          {registrationMeta?.message || f.successDefaultMsg}
        </p>

        {isSynced && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed/40 text-secondary text-xs font-sans font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
            <span>{f.syncedBadge}</span>
          </div>
        )}

        <div className="pt-2 text-xs sm:text-sm font-sans font-semibold tracking-wider uppercase text-tertiary">
          {f.datesFooter}
        </div>
        <p className="font-serif text-sm text-primary/80 italic">
          {f.teamSignoff}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot field for bot protection */}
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
          className="flex items-start gap-3 p-4 rounded-xl bg-error-container/50 border border-error/40 text-on-error-container text-sm font-sans"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-error" />
          <div className="space-y-1">
            <p className="font-medium">{submitError}</p>
            <p className="text-xs text-on-error-container/80">
              {f.writeUsPrefix}{' '}
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="underline underline-offset-2 hover:opacity-80 font-semibold"
              >
                {OFFICIAL_EMAIL}
              </a>
            </p>
          </div>
        </div>
      )}

      {/* SECTION 1: PARTICIPANT INFORMATION */}
      <div className="space-y-5">
        <div className="border-b border-border-alt pb-3">
          <h3 className="font-serif text-xl sm:text-2xl text-primary font-normal">
            {f.section1Title}
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">
            {f.section1Subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          <Input
            id="participant-name"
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
            id="participant-email"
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          <Input
            id="participant-phone"
            name="phone"
            type="tel"
            label={f.phoneLabel}
            required
            autoComplete="tel"
            placeholder={f.phonePlaceholder}
            value={formData.phone}
            onChange={handleChange}
            error={errors.phone}
          />

          <Input
            id="participant-age"
            name="age"
            type="text"
            label={f.ageLabel}
            required
            placeholder={f.agePlaceholder}
            value={formData.age}
            onChange={handleChange}
            error={errors.age}
          />
        </div>

        <Input
          id="participant-residence"
          name="residence"
          label={f.residenceLabel}
          required
          autoComplete="address-level2"
          placeholder={f.residencePlaceholder}
          value={formData.residence}
          onChange={handleChange}
          error={errors.residence}
        />
      </div>

      {/* SECTION 2: RETREAT PREFERENCES & CARE */}
      <div className="space-y-5 pt-4">
        <div className="border-b border-border-alt pb-3">
          <h3 className="font-serif text-xl sm:text-2xl text-primary font-normal">
            {f.section2Title}
          </h3>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">
            {f.section2Subtitle}
          </p>
        </div>

        {/* Accommodation Preference Radio Group */}
        <div className="space-y-2">
          <label className="block font-sans text-label-md uppercase tracking-wider text-on-surface-variant">
            {f.accommodationLabel} <span className="text-tertiary">*</span>
          </label>
          <div className="grid grid-cols-1 gap-3 pt-1">
            <label
              className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                formData.accommodation === 'Yes'
                  ? 'border-primary bg-surface shadow-sm'
                  : 'border-border-alt bg-surface-alt/70 hover:bg-surface'
              }`}
            >
              <input
                type="radio"
                name="accommodation"
                value="Yes"
                checked={formData.accommodation === 'Yes'}
                onChange={() => setFormData((prev) => ({ ...prev, accommodation: 'Yes' }))}
                className="mt-1 h-4 w-4 text-primary accent-primary focus:ring-primary"
              />
              <div className="text-sm">
                <span className="font-medium text-primary block">{f.accYesTitle}</span>
                <span className="text-xs text-on-surface-variant mt-0.5 block leading-relaxed">
                  {f.accYesDesc}
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Room Preference Selection Cards */}
        <div className="space-y-2.5">
          <label className="block font-sans text-label-md uppercase tracking-wider text-on-surface-variant">
            {f.roomPreferenceLabel} <span className="text-tertiary">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            {QUIET_BLOOM_ROOM_OPTIONS.map((option) => {
              const isSelected = formData.roomPreference === option.value;
              const copy = f.roomCards[option.id];
              const approxInr = formatInr(convertUsdToInr(option.totalUsd));

              return (
                <label
                  key={option.id}
                  className={`relative flex flex-col justify-between p-4 sm:p-5 rounded-xl border cursor-pointer transition-all duration-200 focus-within:ring-2 focus-within:ring-primary ${
                    isSelected
                      ? 'border-primary bg-surface shadow-sm ring-1 ring-primary/20'
                      : 'border-border-alt bg-surface-alt/70 hover:bg-surface hover:border-primary/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="roomPreference"
                    value={option.value}
                    checked={isSelected}
                    onChange={() =>
                      setFormData((prev) => ({
                        ...prev,
                        roomPreference: option.value,
                      }))
                    }
                    className="sr-only"
                  />

                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-serif text-lg sm:text-xl text-primary font-normal block leading-snug">
                          {copy.title}
                        </span>
                        <span className="font-sans text-xs text-on-surface-variant block mt-0.5">
                          {copy.typeLabel}
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center justify-center w-5 h-5 rounded-full border shrink-0 mt-0.5 transition-colors ${
                          isSelected
                            ? 'bg-primary border-primary text-surface-bright'
                            : 'border-outline-variant bg-surface'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </span>
                    </div>

                    <div className="pt-2.5 border-t border-border-alt/70 space-y-1">
                      <p className="font-sans text-xs text-on-surface-variant">
                        {copy.baseLabel}
                      </p>
                      <p className="font-sans text-sm sm:text-base font-semibold text-primary">
                        {copy.totalLabel}
                      </p>
                      <p className="font-sans text-xs text-secondary font-medium">
                        {f.roomCards.approxInrPrefix} {approxInr} {f.roomCards.approxInrSuffix}
                      </p>
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
          <p className="font-sans text-[11px] sm:text-xs text-on-surface-variant/85 pt-0.5">
            {f.roomCards.currencyNote}
          </p>
        </div>

        {/* Transportation Checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-3 p-3.5 rounded-xl border border-border-alt bg-surface-alt/50 hover:bg-surface-alt cursor-pointer transition-colors">
            <input
              type="checkbox"
              name="transportation"
              checked={formData.transportation}
              onChange={handleChange}
              className="mt-1 h-4 w-4 text-primary accent-primary rounded focus:ring-primary"
            />
            <div className="text-sm">
              <span className="font-medium text-primary">{f.transportTitle}</span>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {f.transportPrefix}
                <strong className="font-medium text-primary">{f.transportBold}</strong>
                {f.transportSuffix}
              </p>
            </div>
          </label>
        </div>

        {/* Dietary Preferences (Optional) */}
        <Textarea
          id="participant-dietary"
          name="dietary"
          label={f.dietaryLabel}
          rows={3}
          placeholder={f.dietaryPlaceholder}
          value={formData.dietary}
          onChange={handleChange}
        />

        {/* Medical / Accessibility (Optional) */}
        <Textarea
          id="participant-medical"
          name="medical"
          label={f.medicalLabel}
          rows={3}
          placeholder={f.medicalPlaceholder}
          value={formData.medical}
          onChange={handleChange}
        />

        {/* Emergency Contact */}
        <Input
          id="participant-emergency"
          name="emergencyContact"
          label={f.emergencyLabel}
          required
          placeholder={f.emergencyPlaceholder}
          value={formData.emergencyContact}
          onChange={handleChange}
          error={errors.emergencyContact}
        />

        {/* Intention / Seeking */}
        <Textarea
          id="participant-intention"
          name="intention"
          label={f.intentionLabel}
          required
          rows={4}
          placeholder={f.intentionPlaceholder}
          value={formData.intention}
          onChange={handleChange}
          error={errors.intention}
        />
      </div>

      {/* CANCELLATION & REFUND POLICY */}
      <div className="rounded-xl bg-[#F4F0F6]/80 border border-[#DFD8E8] p-4 sm:p-5 space-y-2">
        <div className="flex items-center gap-2 text-primary">
          <Calendar className="w-4 h-4 text-[#5A506B] shrink-0" aria-hidden="true" />
          <h4 className="font-serif text-base sm:text-lg font-normal text-primary">
            {f.cancellationPolicy.title}
          </h4>
        </div>
        <p className="font-sans text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          {f.cancellationPolicy.beforeDate}
          <strong className="font-semibold text-primary">
            {f.cancellationPolicy.deadline}
          </strong>
          {f.cancellationPolicy.afterDate}
        </p>
      </div>

      {/* SECTION 3: PARTICIPANT CONSENT */}
      <div className="space-y-3 pt-3 border-t border-border-alt">
        <label className="flex items-start gap-3 p-4 rounded-xl border border-border-alt bg-surface-alt/70 hover:bg-surface cursor-pointer transition-colors">
          <input
            type="checkbox"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            className="mt-1 h-4 w-4 text-primary accent-primary rounded focus:ring-primary shrink-0"
          />
          <span className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            {f.consentText} <span className="text-tertiary">*</span>
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="text-xs text-error pl-1">
            {errors.consent}
          </p>
        )}
      </div>

      {/* SUBMIT BUTTON */}
      <div className="pt-2">
        <Button
          type="submit"
          variant="terracotta"
          size="lg"
          className="w-full sm:w-auto sm:min-w-[240px] rounded-xl shadow-md hover:shadow-lg transition-all"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              {f.submittingBtn}
            </span>
          ) : (
            <span className="inline-flex items-center gap-2">
              {f.submitBtn}
              <Sparkles className="w-4 h-4" />
            </span>
          )}
        </Button>
        <p className="text-xs text-on-surface-variant/75 mt-3 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
          <span>{f.privacyNote}</span>
        </p>
      </div>
    </form>
  );
}

export default QuietBloomRegistrationForm;
