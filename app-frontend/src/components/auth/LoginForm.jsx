"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useActionState, useEffect } from "react";
import Toast from "../Toast";
import { handleSubmitForm } from "@/components/auth/util";

const LoginForm = () => {
  const [state, formAction, isPending] = useActionState(handleSubmitForm, null);
  const router = useRouter();

  useEffect(() => {
    if (state?.isAuthenticated && !isPending) {
      router.replace("/all_chats");
    }
  }, [state?.isAuthenticated, isPending]);

  return (
    <>
      {!isPending && (state?.error || state?.message) && (
        <Toast
          key={state}
          message={state.error ? JSON.stringify(state.error) : state.message} //TODO: need to generalise error ( api ) structure
          shouldRedirect={false}
          variant={state.error ? "error" : "info"}
        />
      )}
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="w-full max-w-md p-8 space-y-6 bg-surface rounded-xl shadow-lg">
          <h2 className="text-4xl font-extrabold text-center text-text-primary">
            Welcome back
          </h2>
          <p className="text-sm text-center text-text-secondary">
            Sign in to continue to your account.
          </p>
          <form
            className="space-y-6"
            action={(formData) => formAction({ formData, isSignUp: false })}
          >
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-text-primary"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 mt-2 text-text-primary placeholder:text-text-secondary bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-focus"
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-text-primary placeholder:text-text-secondary"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 mt-2 text-text-primary placeholder:text-text-secondary bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-focus"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-3 text-lg font-medium text-white bg-primary hover:bg-primary-hover rounded-lg focus:outline-none focus:ring-4 focus:ring-focus"
            >
              {isPending ? "Signing In..." : "Sign In"}
            </button>
          </form>
          <p className="text-sm text-center text-text-secondary">
            Don't have an account?{" "}
            <Link
              className="font-medium text-primary hover:underline"
              href="/sign_up"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
