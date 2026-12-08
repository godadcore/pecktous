import Link from "next/link";
import { AuthShell } from "@/components/site/auth-shell";

export const metadata = {
  title: "Sign up — Pecktous",
  description: "Create your Pecktous account and open a card.",
};

export default function SignupPage() {
  return (
    <main className="flex-1">
      <AuthShell
        title="Open Pecktous"
        subtitle="Create your account, pick a card, and start spending with clarity."
        footer={
          <>
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-forest-deep">
              Log in
            </Link>
          </>
        }
      >
        <form className="space-y-4" action="/">
          <label className="block text-sm font-medium text-ink">
            Full name
            <input
              type="text"
              name="name"
              required
              placeholder="Hanna Okoro"
              className="mt-2 w-full rounded-2xl border border-forest/15 bg-mist px-4 py-3 text-sm outline-none ring-forest/30 placeholder:text-mute focus:ring-2"
            />
          </label>
          <label className="block text-sm font-medium text-ink">
            Email
            <input
              type="email"
              name="email"
              required
              placeholder="you@email.com"
              className="mt-2 w-full rounded-2xl border border-forest/15 bg-mist px-4 py-3 text-sm outline-none ring-forest/30 placeholder:text-mute focus:ring-2"
            />
          </label>
          <label className="block text-sm font-medium text-ink">
            Password
            <input
              type="password"
              name="password"
              required
              placeholder="Create a password"
              className="mt-2 w-full rounded-2xl border border-forest/15 bg-mist px-4 py-3 text-sm outline-none ring-forest/30 placeholder:text-mute focus:ring-2"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-forest-deep px-4 py-3 text-sm font-semibold text-white transition hover:bg-forest"
          >
            Create account
          </button>
        </form>
      </AuthShell>
    </main>
  );
}
