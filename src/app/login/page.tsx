import Link from "next/link";
import { AuthShell } from "@/components/site/auth-shell";
import { AuthForm } from "@/components/site/auth-form";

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
        <AuthForm submitLabel="Log in" />
      </AuthShell>
    </main>
  );
}
