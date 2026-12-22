"use server";
import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";
export async function createCompany(form: FormData) {
  const { error } = await (await supabase()).rpc("create_company", { company_name: String(form.get("name") ?? "") });
  if (error) throw new Error("Não foi possível criar a empresa.");
  revalidatePath("/", "layout");
}
