# Mundo Pet

Landing page institucional de uma petshop fictícia, feita com Next.js, TypeScript e Tailwind CSS. É um projeto de teste: apresenta os serviços da loja e leva o visitante a agendar pelo WhatsApp.

O site tem uma única página estática, responsiva e em português. Não há backend, banco de dados, login nem formulários.

## Seções da página

| Seção | Conteúdo | Arquivo em `components/` |
| --- | --- | --- |
| Cabeçalho | Nome da loja e navegação por âncoras, fixo no topo | `site-header.tsx` |
| Início | Chamada principal e botão do WhatsApp | `hero-section.tsx` |
| Serviços | Banho e tosa, veterinário, hotel e loja | `services-section.tsx` |
| Diferenciais | Motivos para escolher a loja | `features-section.tsx` |
| Contato | Endereço, horário, telefone e botão do WhatsApp | `contact-section.tsx` |
| Rodapé | Nome e slogan | `site-footer.tsx` |

Todos os componentes são Server Components.

## Stack

- [Next.js](https://nextjs.org/docs) 16 (App Router, Turbopack)
- [React](https://react.dev) 19
- TypeScript 5
- [Tailwind CSS](https://tailwindcss.com/docs) 4
- ESLint 10

## Como rodar

Requer npm e Node.js 20.19+, 22.13+ ou 24+.

```bash
git clone git@github.com:Werberty/projeto_cc.git
cd projeto_cc
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A página inicial fica em `app/page.tsx`, que reúne as seções de `components/`, e é atualizada automaticamente ao salvar.

O projeto ainda não usa nenhuma variável de ambiente; o `.env.example` é só um modelo. Ao criar variáveis, copie-o para `.env.local` e use o prefixo `NEXT_PUBLIC_` apenas para valores que podem ser expostos no navegador.

## Como personalizar

- **Dados da loja:** nome, descrição, endereço, horário, telefone e WhatsApp ficam em `lib/site-config.ts`. Os dados de contato são fictícios: troque-os antes de publicar.
- **Serviços e diferenciais:** edite as listas no início de `services-section.tsx` e `features-section.tsx`.
- **Cores:** altere os tokens em `app/globals.css`.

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
components/      Seções da página e botão do WhatsApp
  ui/            Primitivos reutilizáveis (vazia)
lib/             Helpers, clients e configurações
types/           Tipos globais e schemas compartilhados (vazia)
public/          Arquivos estáticos (vazia)
.agents/skills/  Skills para agentes de IA, com links em .claude/skills/
.claude/rules/   Regras do projeto para o Claude Code
```

As pastas vazias já seguem a organização prevista em `CLAUDE.md` para quando o projeto crescer.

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
