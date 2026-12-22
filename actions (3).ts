"use server";
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";
export async function auth(form: FormData) {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const signup = form.get("intent") === "signup";
  if (!email || password.length < 8) redirect("/login?msg=Informe e-mail e senha com 8 ou mais caracteres");
  const db = await supabase();
  const { data, error } = signup
    ? await db.auth.signUp({ email, password })
    : await db.auth.signInWithPassword({ email, password });
  if (error) redirect("/login?msg=Não foi possível continuar. Confira os dados e tente de novo");
  if (!data.session) redirect("/login?msg=Confirme o e-mail que enviamos e depois entre");
  redirect("/dashboard");
}
export async function signOut() {
  await (await supabase()).auth.signOut();
  redirect("/login");
}
