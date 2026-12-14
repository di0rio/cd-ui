<div align="center">

<img src="public/logo.svg" width="72" height="72" alt="logo do cd/ui">

# cd/ui

**Componentes React enxutos em Base UI e Tailwind CSS v4. Copia pro seu projeto e eles são seus.**

[English](README.md) · **Português (Brasil)**

35 componentes · 15 blocos · ~1.0 kB gzip por componente · claro e escuro

[**Docs**](https://cd-ui.di0rio.dev/pt/docs) · [**Componentes**](https://cd-ui.di0rio.dev/pt/docs/components/button) · [**Blocos**](https://cd-ui.di0rio.dev/pt/blocks) · [**Changelog**](CHANGELOG.md)

<picture>
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/cd-ui-home-light.png">
  <img src=".github/assets/cd-ui-home-dark.png" width="100%" alt="Home do cd/ui">
</picture>

</div>

Componentes React acessíveis em [Base UI](https://base-ui.com) e Tailwind CSS v4, distribuídos como **registry do shadcn**: o código vem pro seu projeto e passa a ser seu. Pensados pra pesar o mínimo (medido em bytes a cada build) e serem óbvios de usar, com validação de formulário por Zod.

Feito por Cauã Diório, com a mesma identidade do portfólio: preto e branco em papel e grafite, a tinta como único destaque, prompt de terminal e o mascote em cartoon.

## Visão geral

### 1. Componentes

Cada componente tem uma página com preview ao vivo, o código, o tamanho em gzip e notas de teclado e acessibilidade.

<picture>
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/cd-ui-components-light.png">
  <img src=".github/assets/cd-ui-components-dark.png" width="100%" alt="Página do Button com preview, tamanho em gzip e comando de instalação">
</picture>

### 2. Blocos

Telas inteiras feitas com cd/ui: login, hero, preços, configurações e mais. Os formulários vêm validados e todo bloco funciona no claro e no escuro.

<picture>
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/cd-ui-blocks-light.png">
  <img src=".github/assets/cd-ui-blocks-dark.png" width="100%" alt="Página de blocos com telas de login e cadastro">
</picture>

### 3. Medido a cada build

Cada componente é medido com esbuild e gzip no build, e os números ficam nas docs. 8 dos 35 são Server Components e não mandam JavaScript pro navegador.

<picture>
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/cd-ui-performance-light.png">
  <img src=".github/assets/cd-ui-performance-dark.png" width="100%" alt="Página de performance com o tamanho em gzip de cada componente">
</picture>

## Usar

Crie um `components.json` mínimo na raiz do projeto (não precisa de `shadcn init`, então nada dos padrões do shadcn é instalado):

```json
{
  "style": "new-york",
  "tailwind": { "css": "src/app/globals.css", "baseColor": "neutral" },
  "aliases": { "components": "@/components", "utils": "@/lib/utils" }
}
```

Um comando instala o tema, o `cn` e todos os componentes:

```bash
npx shadcn@latest add https://cd-ui.di0rio.dev/r/all.json
```

Blocos (opcional): `npx shadcn@latest add https://cd-ui.di0rio.dev/r/all-blocks.json`.

Componentes avulsos, pela URL ou pelo namespace `@cd` (registre no `components.json`):

```bash
npx shadcn@latest add https://cd-ui.di0rio.dev/r/theme.json https://cd-ui.di0rio.dev/r/button.json
npx shadcn@latest add @cd/button
```

```json
{ "registries": { "@cd": "https://cd-ui.di0rio.dev/r/{name}.json" } }
```

## O que tem

35 componentes (ações, exibição, feedback, formulários, overlays e navegação) e 15 blocos prontos (hero, preços, rodapé e outros). Veja todos nas docs.

- **Leve**: média ~1.0 kB gzip por componente (veja `/docs/performance`). Os que não têm estado são Server Components e não mandam JS.
- **Zod sem peso**: o `Form` usa só `zod/v4/core`, então aceita `zod` e `zod/mini`. Passe `schema`, dê `name` aos `Field` e o `onSubmit` recebe os dados validados e tipados.
- **Acessível**: foco, teclado e aria vêm do Base UI. Cada página de componente lista teclas e notas de acessibilidade.
- **Cartoon**: a variante `cartoon` de Button, Badge e Card (contorno grosso, sombra dura, afunda ao apertar e volta com mola). Ajuste com `--cartoon-ink`, `--cartoon-border`, `--cartoon-offset` e `--press-depth`.
- **Combos**: `Confetti` envolve qualquer botão, `AvatarButton` é um Button com avatar, e o toast comemora com `confetti()`. Veja `/docs/combos`.
- **Movimento com propósito**: tokens `--cd-duration-*` de 80 a 240ms e curvas fortes, só `transform`/`opacity`. Ajuste tudo no `:root` e `prefers-reduced-motion` zera as durações em todos.

## Desenvolver

```bash
bun install
bun dev                 # docs em http://localhost:3001
bun run registry:build  # gera registry.json, mede tamanhos e gera public/r/*.json
bun run build           # registry:build + next build
```

### Estrutura

```
src/registry/cd/ui/*.tsx       componentes (o que é distribuído)
src/docs/catalog.json          nome, título, categoria e descrição de cada componente (fonte única)
src/docs/content.ts            exemplos, API, teclado e acessibilidade de cada componente
src/docs/examples/*.tsx        exemplos (preview + código mostrado nas docs)
src/docs/metrics.json          gerado: tamanho gzip e client/server de cada componente
scripts/build-registry.mjs     gera registry.json (dependências lidas dos imports; tema copiado do globals.css)
scripts/metrics.mjs            mede cada componente com esbuild + gzip
src/app/[locale]/docs/...      páginas de docs (/docs/installation, /docs/theme, /docs/components/[name]...)
```

### Adicionar um componente

1. Crie `src/registry/cd/ui/<nome>.tsx` (use `"use client"` só se tiver estado ou eventos).
2. Adicione a entrada em `src/docs/catalog.json`.
3. Crie os exemplos em `src/docs/examples/` e a documentação em `src/docs/content.ts`.
4. `bun run registry:build`.

## Deploy

Na Vercel, `VERCEL_PROJECT_PRODUCTION_URL` entra sozinho nos comandos de instalação e nas dependências entre componentes do registry. Localmente, tudo aponta pra `http://localhost:3001`.

## Contribuindo

Veja [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

[MIT](LICENSE)
