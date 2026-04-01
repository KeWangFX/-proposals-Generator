import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AppUser = {
  id: string;
  email: string;
  fullName: string;
  source: "supabase" | "demo";
};

const demoCookieName = "proposal-platform-demo-user";

export async function getCurrentUser(): Promise<AppUser | null> {
  const supabase = await createSupabaseServerClient();

  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      return {
        id: user.id,
        email: user.email ?? "unknown@example.com",
        fullName:
          user.user_metadata.full_name ??
          user.email?.split("@")[0] ??
          "Workspace owner",
        source: "supabase",
      };
    }
  }

  const cookieStore = await cookies();
  const demoUser = cookieStore.get(demoCookieName)?.value;

  if (!demoUser) {
    return null;
  }

  try {
    const parsed = JSON.parse(demoUser) as {
      id: string;
      email: string;
      fullName: string;
    };

    return {
      ...parsed,
      source: "demo",
    };
  } catch {
    return null;
  }
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function setDemoUserCookie(user: Omit<AppUser, "source">) {
  const cookieStore = await cookies();

  cookieStore.set(demoCookieName, JSON.stringify(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearDemoUserCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(demoCookieName);
}
