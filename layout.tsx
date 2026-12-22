import Link from "next/link";
import { menu } from "@/lib/menu";
import { supabase } from "@/lib/supabase";
import { Logo } from "../logo";
import { signOut } from "../login/actions";
import { createCompany } from "./actions";
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const db = await supabase();
  const { data: companies, error } = await db.from("companies").select("id,name").limit(1);
  if (error) throw new Error("Banco indisponível. Execute a migração SQL no Supabase.");
  if (!companies.length) return (
    <main className="grid min-h-screen place-items-center p-6">
      <form action={createCompany} className="w-full max-w-sm space-y-4">
        <Logo />
        <label className="block">Nome da sua empresa<input className="field mt-2" name="name" minLength={2} maxLength={120} required /></label>
        <button className="btn w-full">Criar empresa</button>
      </form>
    </main>
  );
  return (
    <div className="md:flex md:min-h-screen">
      <aside className="border-line bg-panel p-4 md:w-60 md:shrink-0 md:border-r">
        <Logo />
        <p className="mb-4 truncate text-sm text-muted">{companies[0].name}</p>
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {menu.map(([slug, label]) => <Link key={slug} href={`/${slug}`} className="whitespace-nowrap rounded-md px-3 py-2 text-sm hover:bg-brand/20">{label}</Link>)}
        </nav>
        <form action={signOut}><button className="mt-4 cursor-pointer text-sm text-muted">Sair</button></form>
      </aside>
      <main className="min-w-0 flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
