# V8 Business OS

## Arquitetura
Next.js (App Router, Server Actions) → Supabase (Auth, PostgreSQL com RLS, Storage).
Multiempresa em banco único: cada tabela de negócio tem `company_id` e política RLS.
Webhooks da Meta entrarão em rotas de servidor, com validação de assinatura; tokens só no servidor.

## Planejamento do banco
Pronto: companies, memberships, activity_logs.
- Fase 2: leads, customers, interactions, campaigns, contents, sales
- Fase 4: products (unique company_id+sku), stock_movements, supplies, recipes (fichas técnicas)
- Fase 5: revenues, expenses, payments
- Fase 6: contracts, documents
- Fases 7–8: integrations, conversations, messages
- Fase 9: automations, automation_runs
Regra: chaves estrangeiras compostas (company_id, id), para nunca ligar dados de empresas diferentes.

## Ordem
1 base · 2 CRM · 3 dashboard · 4 estoque/CMV · 5 financeiro/valuation · 6 contratos · 7 Instagram · 8 WhatsApp · 9 automações, testes e publicação

## Instalação
1. Crie um projeto em supabase.com (região São Paulo).
2. No SQL Editor, execute `supabase/migrations/001_base.sql` uma vez.
3. Em Authentication > URL Configuration, informe a URL do app.
4. Copie `.env.example` para `.env.local` e preencha com a URL e a chave anon/publishable (Project Settings > API). Nunca use a chave service_role no navegador.
5. `npm install && npm run dev` (Node 20 ou superior).

## Bolt.new
Envie a pasta para um repositório no GitHub e importe no Bolt (ou envie os arquivos no chat).
Cadastre as duas variáveis no `.env`. Peça ao Bolt para manter Next.js e não recriar o banco.
Se a prévia falhar, publique pela Vercel com as mesmas variáveis.

## Dependências externas (Fases 7–8)
Meta Business verificado, app em developers.facebook.com, Instagram profissional, número para a Cloud API,
análise do app pela Meta (pode demorar: comece cedo), política de privacidade publicada.

## Teste de isolamento
Crie duas contas com empresas diferentes e confirme que cada uma só enxerga a própria.

## LGPD (pendente)
Termos, política de privacidade, registro de consentimento, exportação e exclusão de dados.
