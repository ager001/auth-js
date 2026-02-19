/* eslint-disable @typescript-eslint/no-explicit-any */

"use server"; // says this is a server action

import { z } from "zod"; // zod is a validation library for email and passwords
import { createSession, deleteSession } from "../lib/session";
import { redirect } from "next/navigation";

//dummy user
{
  /*
  This is just a hardcoded user.

In real apps:

You would check a database

Compare hashed passwords

Right now this is just for testing. */
}
const testUser = {
  id: "1",
  email: "agermidenga@gmail.com",
  password: "37112486@Ager",
};

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }).trim(),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .trim(),
});

{
  /*
  above
  You are defining validation rules.
  This means:

Must be a string

Must be valid email format

Remove extra spaces

If invalid → show custom message
  

Password Rule:
This means:

Must be string

At least 8 characters

Trim whitespace
  */
}

{
  /*This is your Server Action.

When the form submits:
This function runs automatically.
remember it has been imported in the loginForm file */
}
export async function login(prevState: any, formData: FormData) {
  const result = loginSchema.safeParse(Object.fromEntries(formData));
  {
    /*Very important line.
    Object.fromEntries(formData)
Turns:
FormData into {
  email: "...",
  password: "..."
}
  loginSchema.safeParse(...)This validates safely.

Instead of throwing error, it returns:
{
  success: true,
  data: ...
}
or 
{
  success: false,
  data: ...
}


 */
  }

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }

  {
    /*if validation fails return {
  errors: {
    email: ["Invalid email"],
    password: ["Too short"]
  }
}
This goes back to your form.

And this line in your form shows it:

{state?.errors?.email && ...}
 */
  }

  const { email, password } = result.data; // this tells typescript that the data of email and password is valid

  if (email !== testUser.email || password !== testUser.password) {
    return {
      errors: {
        email: ["Invalid email or password"],
      },
    };
  }

  {
    /*
    This checks:

Does email match?

Does password match?

If not: return the error
    */
  }

  await createSession(testUser.id);
  {
    /*
    This likely:

Creates cookie

Stores user ID

Logs user in

Now user is authenticated.
    */
  }

  redirect("/dashboard");
}

{
  /*
  This:

Immediately sends user to /dashboard

Stops execution

Does NOT return anything
  */
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}

{
  /*
  Removes cookie.
  */
}

{
  /*
    Architecture Overview

Client side:

Form

useActionState

useFormStatus

Server side:

Validation

Authentication

Session handling

Redirect

This is modern App Router auth pattern.

⚠️ Important Production Notes

Right now this is NOT secure because:

Password is plain text

No hashing

No database

Hardcoded user

In real app:

Use bcrypt

Compare hashed password

Use database

Use proper auth system
    */
}
