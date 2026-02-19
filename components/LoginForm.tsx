"use client"; // this is a client component

import { useActionState } from "react"; // calls a server action and stores its returned result
import { useFormStatus } from "react-dom"; //checks if the form is currently submitting
import { login } from "@/actions/actions"; //server action being imported from the actions folder

export function LoginForm() {
  const [state, loginAction] = useActionState(login, undefined);

  {
    /*
    This is VERY important.

What this does:

login → your server function

undefined → initial state
    */
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <form
        action={loginAction}
        className="w-full max-w-md space-y-6 rounded-2xl bg-white p-8 shadow-lg"
      >
        {/*This automatically:Sends form data to the server, Calls your login action, Updates state
        action={loginAction}

This connects the form to your Server Action.

When you click submit:

Form data is collected

Sent to the server

login() runs

Its return value updates state

No manual fetch, no API route needed. */}

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/*Error management down below */}
        {state?.errors?.email && (
          <p className="text-sm font-medium text-red-500">
            {state.errors.email}
          </p>
        )}

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/*Error management of password */}
        {state?.errors?.password && (
          <p className="text-sm font-medium text-red-500">
            {state.errors.password}
          </p>
        )}

        <SubmitButton />

        {/*useFormStatus() only works inside a component that is inside the form.
      so we have to input the button inside the form */}
      </form>
    </div>
  );
}

/*This is a child component of the form. */
function SubmitButton() {
  const { pending } = useFormStatus();
  {
    /*
    This tells you:

Is the form currently submitting?

pending = true → while server action is running

pending = false → when finished
    */
  }

  {
    /* 
       When submitting:

pending = true

Button becomes disabled

Prevents double submission
        */
  }

  return (
    <button
      disabled={pending}
      type="submit"
      className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? "Logging in..." : "Login"}
    </button>
  );
}

{
  /*
    Full Flow Summary

User types email & password

Clicks Login

Form sends data to login server action

Server validates:

If errors → returns { errors: {...} }

If success → maybe redirects

state updates automatically

Errors display automatically

Button disables while submitting

No:

useState

onSubmit handler

fetch

API routes

Everything handled by Server Actions.
    */
}
