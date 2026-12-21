"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import { CheckIcon, PhoneIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { clinicContact } from "@/lib/content";
import type { Dictionary } from "@/lib/content/types";
import { interpolate } from "@/lib/format";

type FieldName = "name" | "phone" | "service" | "date";
type FormErrors = Partial<Record<FieldName, string>>;

interface FormValues {
  name: string;
  phone: string;
  service: string;
  date: string;
}

const EMPTY_VALUES: FormValues = {
  name: "",
  phone: "",
  service: "",
  date: "",
};

const FIELD_ORDER: FieldName[] = ["name", "phone", "service", "date"];

function subscribeToNothing() {
  return () => {};
}

function getTodaySnapshot() {
  return toDateInputValue(new Date());
}

function getServerTodaySnapshot() {
  return "";
}

function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const FIELD_CLASS =
  "w-full border-0 border-b border-outline bg-transparent px-0 py-gutter-sm font-body text-body-md text-on-surface transition-[border-color,color] duration-200 placeholder:text-on-surface-variant/70 focus:border-primary aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus:border-red-600";

interface BookingFormProps {
  dict: Dictionary;
}

function Field({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <Reveal delay={delay} className="group flex flex-col gap-1.5">
      {children}
    </Reveal>
  );
}

/**
 * Phase 1: UI + client-side validation only. No appointment request is sent
 * anywhere. TODO(booking): wire the chosen handoff (WhatsApp deep link, email
 * relay or booking provider) once the clinic decides how bookings are handled.
 */
export function BookingForm({ dict }: BookingFormProps) {
  const copy = dict.booking;
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const today = useSyncExternalStore(
    subscribeToNothing,
    getTodaySnapshot,
    getServerTodaySnapshot,
  );
  const noticeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) {
      noticeRef.current?.focus();
    }
  }, [submitted]);

  const updateField = (field: FieldName, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const phoneDigits = values.phone.replace(/\D/g, "");

    if (values.name.trim().length < 2) {
      nextErrors.name = copy.errors.name;
    }

    if (
      !/^\+?[0-9\s().-]+$/.test(values.phone.trim()) ||
      phoneDigits.length < 8 ||
      phoneDigits.length > 15
    ) {
      nextErrors.phone = copy.errors.phone;
    }

    if (!values.service) {
      nextErrors.service = copy.errors.service;
    }

    if (!values.date || values.date < toDateInputValue(new Date())) {
      nextErrors.date = copy.errors.date;
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setSubmitted(false);
      document.getElementById(`booking-${firstInvalid}`)?.focus();
      return;
    }

    setSubmitted(true);
  };

  const fieldError = (field: FieldName) =>
    errors[field] ? (
      <p
        id={`booking-${field}-error`}
        className="field-error font-label text-label-sm text-red-600"
      >
        {errors[field]}
      </p>
    ) : null;

  return (
    <div className="glass-card flex w-full flex-col gap-gutter-lg rounded-2xl p-gutter-lg sm:p-gutter-xl">
      <form noValidate onSubmit={handleSubmit} className="flex w-full flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 gap-x-gutter-lg gap-y-gutter-lg md:grid-cols-2">
          <Field delay={80}>
            <label
              htmlFor="booking-name"
              className="font-label text-label-sm text-on-surface-variant transition-colors duration-200 group-focus-within:text-primary"
            >
              {copy.nameLabel}
            </label>
            <input
              id="booking-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder={copy.namePlaceholder}
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "booking-name-error" : undefined}
              className={FIELD_CLASS}
            />
            {fieldError("name")}
          </Field>

          <Field delay={150}>
            <label
              htmlFor="booking-phone"
              className="font-label text-label-sm text-on-surface-variant transition-colors duration-200 group-focus-within:text-primary"
            >
              {copy.phoneLabel}
            </label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              required
              dir="ltr"
              inputMode="tel"
              autoComplete="tel"
              placeholder={copy.phonePlaceholder}
              value={values.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? "booking-phone-error" : undefined}
              className={`${FIELD_CLASS} text-end tabular-nums`}
            />
            {fieldError("phone")}
          </Field>

          <Field delay={220}>
            <label
              htmlFor="booking-service"
              className="font-label text-label-sm text-on-surface-variant transition-colors duration-200 group-focus-within:text-primary"
            >
              {copy.serviceLabel}
            </label>
            <select
              id="booking-service"
              name="service"
              required
              value={values.service}
              onChange={(event) => updateField("service", event.target.value)}
              aria-invalid={errors.service ? true : undefined}
              aria-describedby={errors.service ? "booking-service-error" : undefined}
              className={`${FIELD_CLASS} ${values.service ? "" : "text-on-surface-variant/80"}`}
            >
              <option value="" disabled>
                {copy.servicePlaceholder}
              </option>
              {copy.serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldError("service")}
          </Field>

          <Field delay={290}>
            <label
              htmlFor="booking-date"
              className="font-label text-label-sm text-on-surface-variant transition-colors duration-200 group-focus-within:text-primary"
            >
              {copy.dateLabel}
            </label>
            <input
              id="booking-date"
              name="date"
              type="date"
              required
              min={today || undefined}
              value={values.date}
              onChange={(event) => updateField("date", event.target.value)}
              aria-invalid={errors.date ? true : undefined}
              aria-describedby={errors.date ? "booking-date-error" : undefined}
              className={FIELD_CLASS}
            />
            {fieldError("date")}
          </Field>
        </div>

        <Reveal
          delay={360}
          className="flex flex-col items-center justify-between gap-gutter-md pt-gutter-sm md:flex-row"
        >
          <button
            type="submit"
            className="btn-fill btn-shine inline-flex w-full items-center justify-center rounded-full px-gutter-xl py-gutter-md font-label text-label-lg md:w-auto"
          >
            {copy.submit}
          </button>
          <span className="text-center font-label text-label-sm text-on-surface-variant">
            {copy.privacy}
          </span>
        </Reveal>
      </form>

      {submitted ? (
        <div
          ref={noticeRef}
          role="status"
          tabIndex={-1}
          className="notice-in flex flex-col items-center gap-gutter-sm rounded-lg border border-outline bg-surface-container p-gutter-md text-center text-on-surface outline-none"
        >
          <span
            aria-hidden="true"
            className="notice-badge flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary"
          >
            <CheckIcon className="size-5" />
          </span>
          <p className="font-title text-title-md text-on-surface">
            {copy.notActiveTitle}
          </p>
          <p className="max-w-md font-body text-body-md text-on-surface-variant text-pretty">
            {interpolate(copy.notActiveBody, {
              phone: clinicContact.phoneDisplay,
            })}
          </p>
          <a
            href={clinicContact.phoneHref}
            className="mt-1 inline-flex flex-wrap items-center justify-center gap-gutter-sm rounded-full border border-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-primary transition-colors duration-150 hover:bg-primary hover:text-on-primary"
          >
            <PhoneIcon className="size-4" />
            <span>{copy.callCta}</span>
            <span dir="ltr" className="tabular-nums">
              {clinicContact.phoneDisplay}
            </span>
          </a>
        </div>
      ) : null}
    </div>
  );
}
