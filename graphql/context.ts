import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function createContext() {
  const headersList = await headers();
  try {
    const session = await auth.api.getSession({
      headers: headersList,
    });

    return {
      user: session?.user || null,
      session: session?.session || null,
    };
  } catch (error) {
    console.error("Failed to get session:", error);
    return {
      user: null,
      session: null,
    };
  }
}
