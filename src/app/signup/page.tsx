import Link from "next/link";
import { AuthShell } from "@/components/site/auth-shell";
import { AuthForm } from "@/components/site/auth-form";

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
        <AuthForm mode="signup" submitLabel="Create account" />
      </AuthShell>
    </main>
  );
}
