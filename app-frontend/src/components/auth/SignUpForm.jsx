"use client";
import { useActionState, useEffect } from "react";

import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Toast from "../Toast";
import { handleSubmitForm } from "@/components/auth/util";

const SignUpForm = () => {
  const [state, formAction, isPending] = useActionState(handleSubmitForm, null);
  const dispatch = useDispatch();
  const router = useRouter();
  console.log("state : ", state);

  useEffect(() => {
    if (state?.isAuthenticated && !isPending) {
      // dispatch(addUser({ email: state?.email }));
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
      <div className="flex items-center justify-center h-[calc(100vh-65px)]">
        <div className="w-full max-w-md p-8 space-y-6 rounded-xl shadow-lg bg-surface">
          <h2 className="text-4xl font-extrabold text-center text-text-primary">
            Chatify
          </h2>
          <p className="text-sm text-center text-text-secondary">
            Welcome back! Please login to your account.
          </p>
          <form
            className="space-y-6"
            action={(e) => formAction({ formData: e, isSignUp: true })}
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-text-primary "
              >
                Name
              </label>
              <input
                type="name"
                id="name"
                name="name"
                placeholder="Enter your name"
                className="w-full px-4 py-3 mt-2 text-text-primary  bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-focus"
                required
                pattern=".*\S+.*" 

              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-text-primary "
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
              {isPending ? "Signing Up..." : "Sign Up"}
            </button>
          </form>
          <p className="text-sm text-center text-gray-500">
            Already have an account?{" "}
            <Link
              className="font-medium text-blue-600 hover:underline"
              href="/login"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default SignUpForm;
