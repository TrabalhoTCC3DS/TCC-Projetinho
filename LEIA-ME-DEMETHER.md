# Demether — código-fonte completo

Projeto acadêmico da Etec Prof. Camargo Aranha para conectar estabelecimentos
com alimentos próprios para consumo a organizações receptoras.

## Tecnologias

- TypeScript, React e Next.js por meio do Vinext;
- CSS responsivo;
- Cloudflare Worker;
- banco Cloudflare D1;
- Drizzle ORM e migrações SQL;
- autenticação gerenciada pelo ChatGPT disponível na implantação do Sites;
- modo demonstrativo de login por e-mail.

## Executar localmente

Pré-requisitos:

- Node.js 22.13 ou superior;
- npm;
- Linux ou WSL para os scripts auxiliares do projeto.

Na pasta do projeto:

```bash
npm ci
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
- `/login`: acesso demonstrativo e entrada com ChatGPT;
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
segura em um piloto com usuários reais. A implantação atual também oferece
entrada gerenciada pelo ChatGPT.

## Implantação de referência

https://demether-solidaria.carloshenrique110106.chatgpt.site

## Observação

O projeto não inclui `node_modules` nem arquivos de compilação. Execute
`npm ci` para instalar exatamente as dependências registradas no
`package-lock.json`.
