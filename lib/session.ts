import "server-only"; // Ensures this file runs only on the server

import { SignJWT, jwtVerify } from "jose"; // Library for creating & verifying JWTs
import { cookies } from "next/headers"; // Access request/response cookies in App Router

// Get secret key from environment variables
const secretKey = process.env.SESSION_SECRET;

// Convert string secret into Uint8Array (required by jose)
const encodedKey = new TextEncoder().encode(secretKey);

// ---------------------------
// Create Session (Login)
// ---------------------------
export async function createSession(userId: string) {
  // Set expiration date to 7 days from now
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  // Create signed JWT containing userId and expiration
  const session = await encrypt({ userId, expiresAt });

  // Get cookie store (Next.js 15+ requires await)
  const cookieStore = await cookies();

  // Save JWT inside httpOnly secure cookie
  cookieStore.set("session", session, {
    httpOnly: true, // Prevent JS access (XSS protection)
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt, // Cookie expiration
  });
}

// ---------------------------
// Delete Session (Logout)
// ---------------------------
export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session"); // Remove session cookie
}

// Type for JWT payload
type SessionPayload = {
  userId: string;
  expiresAt: Date;
};

// ---------------------------
// Encrypt (Create JWT)
// ---------------------------
export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload) // Create JWT with payload
    .setProtectedHeader({ alg: "HS256" }) // Set signing algorithm
    .setIssuedAt() // Add issued-at timestamp
    .setExpirationTime("7d") // Set expiration to 7 days
    .sign(encodedKey); // Sign token using secret key
}

// ---------------------------
// Decrypt (Verify JWT)
// ---------------------------
export async function decrypt(session: string | undefined = "") {
      
      if (!session) return null;

  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ["HS256"], // Ensure correct algorithm
    });

    return payload; // Return decoded payload if valid
  } catch (error) {
    console.log("Failed to verify session", error);
    return null; // Important: explicitly return null to prevent bypass
  }
}



{
  /*
  This file implements a:

Stateless JWT-based authentication session system using secure HTTP-only cookies in Next.js (App Router).

It is responsible for:

Creating sessions (login)

Storing sessions in cookies

Verifying sessions

Deleting sessions (logout)

Ensuring server-only execution
  

Client (Login Form)
        ↓
Server Action (login)
        ↓
createSession()
        ↓
JWT Created + Stored in Cookie
        ↓
Protected Routes verify JWT




  */
}