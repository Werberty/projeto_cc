# Projeto 1

Projeto de teste com Next.js, TypeScript e Tailwind CSS. A página inicial é uma landing page simples da petshop fictícia Mundo Pet.

## Stack

- [Next.js](https://nextjs.org/docs) 16 (App Router, Turbopack)
- [React](https://react.dev) 19
- TypeScript 5
- [Tailwind CSS](https://tailwindcss.com/docs) 4
- ESLint 10

## Como rodar

Requer Node.js 20.9 ou superior e npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A página inicial fica em `app/page.tsx`, que reúne as seções de `components/`, e é atualizada automaticamente ao salvar.

O nome, o endereço, o horário, o telefone e o link do WhatsApp ficam em `lib/site-config.ts`. Os dados de contato são fictícios: troque-os antes de publicar.

O projeto ainda não usa nenhuma variável de ambiente; o `.env.example` é só um modelo. Ao criar variáveis, use o prefixo `NEXT_PUBLIC_` apenas para valores que podem ser expostos no navegador.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run start` | Serve o build de produção (rode `build` antes) |
| `npm run lint` | Executa o ESLint |
| `npm run type-check` | Gera os tipos das rotas e verifica o TypeScript |

Ainda não há testes automatizados configurados.

## Estrutura

```text
app/             Rotas, layout e estilos globais
actions/         Server Actions (vazia)
components/      Componentes de feature
  ui/            Primitivos reutilizáveis (vazia)
lib/             Helpers, clients e configurações
types/           Tipos globais e schemas compartilhados (vazia)
public/          Arquivos estáticos (vazia)
```

Os imports podem usar o alias `@/`, que aponta para a raiz do projeto.

## Configuração

- **Tailwind CSS:** os design tokens ficam no bloco `@theme` de `app/globals.css`; não há `tailwind.config.ts`.
- **Next.js:** `next.config.ts` habilita `cacheComponents` e `partialPrefetching`, além do loader do Tailwind para o Turbopack.
- **Fontes:** Geist e Geist Mono, carregadas com `next/font` em `app/layout.tsx`.

## Convenções

As convenções de código, branches e commits estão em [`CLAUDE.md`](CLAUDE.md). Antes de concluir uma série de mudanças, rode:

```bash
npm run type-check && npm run lint
```
