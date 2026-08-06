# Demether — código-fonte completo

Projeto acadêmico da Etec Prof. Camargo Aranha para conectar estabelecimentos
com alimentos próprios para consumo a organizações receptoras.

## Tecnologias

- TypeScript, React e Next.js (App Router);
- CSS responsivo;
- banco SQLite hospedado no Turso, acessado via Drizzle ORM;
- migrações SQL versionadas;
- modo demonstrativo de login por e-mail.

## Executar localmente

Pré-requisitos:

- Node.js 20.9 ou superior;
- npm.

Na pasta do projeto:

```bash
npm install
npm run dev
```

Para verificar o código:

```bash
npm run lint
npm run build
```

## Banco de dados

O esquema está em `db/schema.ts`. As migrações já geradas estão em `drizzle/`.

As tabelas principais são:

- `donations`: ofertas e suas condições de retirada;
- `messages`: mensagens entre doador e organização;
- `reviews`: avaliações após entregas;
- `profiles`: perfis institucionais demonstrativos.

Depois de mudar o esquema:

```bash
npm run db:generate
```

## Telas e fluxos

- `/`: página inicial;
- `/login`: acesso demonstrativo por e-mail e senha;
- `/cadastro`: cadastro de doador ou ONG;
- `/painel`: painel completo com navegação interna.

O painel contém:

- doadores e alimentos próximos;
- pesquisa e filtros por categoria e distância;
- detalhes e solicitação de oferta;
- publicação de doação com checklist sanitário;
- histórico;
- comprovante;
- chat;
- avaliações;
- notificações;
- conta e preferências de privacidade.

## APIs

- `GET/POST /api/donations`;
- `GET/POST /api/messages`;
- `GET/POST /api/reviews`;
- `POST /api/profiles`.

## Login demonstrativo

Para conhecer o fluxo sem configurar um provedor de identidade, informe
qualquer e-mail válido e uma senha com pelo menos seis caracteres.

Esse modo é adequado para apresentação do TCC, mas não substitui autenticação
segura em um piloto com usuários reais.

## Banco de dados em produção (Turso)

O projeto usa SQLite via [Turso](https://turso.tech) (plano gratuito), o que
funciona bem em ambientes serverless como a Vercel. Sem configurar nada, o
`npm run dev` local já funciona sozinho usando um arquivo `local.db`.

Para produção, crie um banco gratuito no Turso e defina as variáveis de
ambiente `TURSO_DATABASE_URL` e `TURSO_AUTH_TOKEN` (veja `.env.example`).

## Deploy na Vercel

1. Suba este projeto para um repositório no GitHub.
2. Em https://vercel.com, clique em "Add New… > Project" e importe o
   repositório. A Vercel detecta o Next.js automaticamente.
3. Antes de clicar em "Deploy", adicione as variáveis de ambiente
   `TURSO_DATABASE_URL` e `TURSO_AUTH_TOKEN` (Settings > Environment
   Variables).
4. Clique em "Deploy". Em poucos minutos o site fica disponível em uma URL
   `*.vercel.app`.

## Observação

O projeto não inclui `node_modules`. Execute `npm install` para instalar as
dependências (o `package-lock.json` será gerado nesse passo).
