"use server";

import { redirect } from "next/navigation";

import { clearDemoUserCookie, setDemoUserCookie } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { authInputSchema } from "@/lib/types";

function getString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "");
}

export async function loginAction(formData: FormData) {
  const parsed = authInputSchema.safeParse({
    email: getString(formData, "email"),
    password: getString(formData, "password"),
  });

  if (!parsed.success) {
    redirect(`/login?error=${encodeURIComponent("Please enter valid credentials.")}`);
  }

  const supabase = await createSupabaseServerClient();

  if (supabase) {
    const { error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error) {
      redirect(`/login?error=${encodeURIComponent(error.message)}`);
    }
  } else {
    await setDemoUserCookie({
      id: "demo-user",
      email: parsed.data.email,
      fullName: parsed.data.email.split("@")[0] || "Demo User",
    });
  }

  redirect("/dashboard");
}

export async function signupAction(formData: FormData) {
  const parsed = authInputSchema.safeParse({
    email: getString(formData, "email"),
    password: getString(formData, "password"),
    fullName: getString(formData, "fullName"),
  });

  if (!parsed.success || !parsed.data.fullName) {
    redirect(`/signup?error=${encodeURIComponent("Please complete all fields.")}`);
  }

  const supabase = await createSupabaseServerClient();

  if (supabase) {
    const { error: signUpError } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        data: {
          full_name: parsed.data.fullName,
        },
      },
    });

    if (signUpError) {
      redirect(`/signup?error=${encodeURIComponent(signUpError.message)}`);
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (signInError) {
      redirect(
        `/login?error=${encodeURIComponent(
          "Account created. Sign in after confirming the email if required.",
        )}`,
      );
    }
  } else {
    await setDemoUserCookie({
      id: "demo-user",
      email: parsed.data.email,
      fullName: parsed.data.fullName,
    });
  }

  redirect("/dashboard");
}

export async function logoutAction() {
  const supabase = await createSupabaseServerClient();

  if (supabase) {
    await supabase.auth.signOut();
  }

  await clearDemoUserCookie();
  redirect("/login");
}
