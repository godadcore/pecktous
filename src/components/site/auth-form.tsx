"use client";

import { FormEvent, useState } from "react";

const fieldClass =
  "mt-2 w-full rounded-2xl border border-forest/15 bg-mist px-4 py-3 text-sm outline-none ring-forest/30 placeholder:text-mute focus:ring-2";

export function AuthForm({
  mode = "login",
  submitLabel,
}: {
  mode?: "login" | "signup";
  submitLabel: string;
}) {
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(
      mode === "signup"
        ? "Account demo only — backend wiring comes next."
        : "Demo login only — connect auth when you are ready.",
    );
  };

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate={false}>
      {mode === "signup" ? (
        <label className="block text-sm font-medium text-ink">
          Full name
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Hanna Okoro"
            className={fieldClass}
          />
        </label>
      ) : null}
      <label className="block text-sm font-medium text-ink">
        Email
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@email.com"
          className={fieldClass}
        />
      </label>
      <label className="block text-sm font-medium text-ink">
        Password
        <input
          type="password"
          name="password"
          required
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          placeholder={mode === "signup" ? "Create a password" : "••••••••"}
          className={fieldClass}
        />
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-forest-deep px-4 py-3 text-sm font-semibold text-white transition hover:bg-forest"
      >
        {submitLabel}
      </button>
      {message ? (
        <p className="rounded-2xl bg-lilac-soft px-4 py-3 text-sm text-forest-deep" role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
