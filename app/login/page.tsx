// app/login/page.tsx (server component)
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import LoginFormClient from "@/components/LoginFormClient"; // client wrapper

const LoginPage = async () => {
  // 1️⃣ Get cookies server-side
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;

  // 2️⃣ Decrypt JWT
  const session = await decrypt(sessionCookie);

  // 3️⃣ Redirect logged-in users
  if (session?.userId) {
    redirect("/dashboard");
  }

  // 4️⃣ Render client login form
  return <LoginFormClient />;
};

export default LoginPage;
