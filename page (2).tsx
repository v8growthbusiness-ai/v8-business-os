const cards = ["Faturamento mensal","Lucro líquido","Leads recebidos","Taxa de conversão","Ticket médio","Clientes ativos"];
export default function Dashboard() {
  return (<>
    <h1 className="text-3xl font-bold">Dashboard</h1>
    <p className="mt-1 text-muted">Os indicadores aparecem quando houver dados reais cadastrados (Fase 3).</p>
    <div className="mt-8 grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => <section key={c} className="bg-panel p-5"><h2 className="text-sm text-muted">{c}</h2><p className="mt-2 text-sm">Sem dados</p></section>)}
    </div>
  </>);
}
