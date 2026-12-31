"use client";

import { useActionState } from "react";

import { Field } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";

import { submitContact } from "../actions";
import { initialContactState } from "../schema";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContact, initialContactState);
  const errors = state.errors ?? {};
  const values = state.values;

  return (
    <form action={formAction} className="flex flex-col gap-6" noValidate>
      {state.status === "error" && state.message && (
        <div role="alert" className="text-body-sm border border-line-default p-5 text-fg-default">
          {state.message}
        </div>
      )}
      {state.status === "stub" && state.message && (
        <div role="status" className="text-body-sm border border-line-default p-5 text-fg-default">
          {state.message}
        </div>
      )}

      <Field
        id="contact-name"
        name="name"
        label="Name"
        autoComplete="name"
        required
        defaultValue={values?.name}
        error={errors.name?.[0]}
      />
      <Field
        id="contact-subject"
        name="subject"
        label="Subject"
        autoComplete="off"
        required
        defaultValue={values?.subject}
        error={errors.subject?.[0]}
      />
      <Field
        id="contact-email"
        name="email"
        label="Email"
        type="email"
        inputMode="email"
        autoComplete="email"
        required
        defaultValue={values?.email}
        error={errors.email?.[0]}
      />
      <Field
        id="contact-message"
        name="message"
        label="Message"
        textarea
        rows={6}
        required
        defaultValue={values?.message}
        error={errors.message?.[0]}
      />

      <div className="sr-only">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
      </div>

      <SubmitButton pending={isPending}>Send message</SubmitButton>
    </form>
  );
}
