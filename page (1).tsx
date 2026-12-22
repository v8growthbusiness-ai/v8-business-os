import { notFound } from "next/navigation";
import { menu } from "@/lib/menu";
export default async function Modulo({ params }: { params: Promise<{ modulo: string }> }) {
  const { modulo } = await params;
  const item = menu.find(([slug]) => slug === modulo);
  if (!item) notFound();
  return (<><h1 className="text-3xl font-bold">{item[1]}</h1><p className="mt-2 text-muted">Ainda não disponível. Previsto para a Fase {item[2] === 1 ? 2 : item[2]}.</p></>);
}
