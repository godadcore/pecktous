import Link from "next/link";
import { AuthShell } from "@/components/site/auth-shell";

export const metadata = {
  title: "Log in — Pecktous",
  description: "Sign in to your Pecktous account.",
};

export default function LoginPage() {
  return (
    <main className="flex-1">
      <AuthShell
        title="Welcome back"
        subtitle="Log in to move money, check balances, and manage your Pecktous cards."
        footer={
          <>
            New here?{" "}
            <Link href="/signup" className="font-semibold text-forest-deep">
              Create an account
            </Link>
          </>
        }
      >
        <form className="space-y-4" action="/">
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
              placeholder="••••••••"
              className="mt-2 w-full rounded-2xl border border-forest/15 bg-mist px-4 py-3 text-sm outline-none ring-forest/30 placeholder:text-mute focus:ring-2"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-forest-deep px-4 py-3 text-sm font-semibold text-white transition hover:bg-forest"
          >
            Log in
          </button>
        </form>
      </AuthShell>
    </main>
  );
}
