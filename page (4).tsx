import { Logo } from "../logo";
import { auth } from "./actions";
export default async function Login({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <form action={auth} className="w-full max-w-sm space-y-4">
        <Logo />
        <h1 className="text-muted">Entre no V8 Business OS</h1>
        {msg && <p role="alert" className="border-l-2 border-brand pl-3 text-sm">{msg}</p>}
        <input className="field" name="email" type="email" placeholder="E-mail" aria-label="E-mail" required />
        <input className="field" name="password" type="password" placeholder="Senha" aria-label="Senha" minLength={8} required />
        <button className="btn w-full" name="intent" value="login">Entrar</button>
        <button className="w-full cursor-pointer text-sm text-muted" name="intent" value="signup">Criar conta</button>
      </form>
    </main>
  );
}
