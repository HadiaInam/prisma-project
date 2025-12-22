"use server";

import { signIn, signOut } from "@/auth";

export async function handleGithubSignIn() {
  await signIn("github", { redirectTo: "/" });
}

export async function handleSignOut() {
  await signOut({ redirectTo: "/auth/signin" });
}

