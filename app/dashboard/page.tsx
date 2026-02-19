import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import DashboardClient from "@/components/DashboardClient";

const DashboardPage = async () => {
  // Get session cookie (server-side)
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;

  // Verify JWT
  const session = await decrypt(sessionCookie);

  // If not logged in → redirect to login
  if (!session?.userId) {
    redirect("/login");
  }

  // If valid session → render client dashboard
  return <DashboardClient />;
};

export default DashboardPage;
