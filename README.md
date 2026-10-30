# Agência Topum: webpage

Página "em construção" da Agência Topum: animação da logo, transição de pixels e landing.

Stack: [Next.js](https://nextjs.org/docs), [Motion](https://motion.dev/docs), [Tailwind CSS](https://tailwindcss.com/docs), [React Icons](https://react-icons.github.io/react-icons/) e [Vercel](https://vercel.com/docs).

## Rodar localmente

Com Node.js 20.9 ou superior:

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Rodar com Docker

Build de produção, em http://localhost:3000:

```bash
docker compose up --build
```

Desenvolvimento com hot reload, em http://localhost:3001:

```bash
docker compose --profile dev up --build dev
```

## Publicar na Vercel

1. Envie este repositório para o GitHub, GitLab ou Bitbucket.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório. O framework é detectado pelo `vercel.json`, e nenhuma variável de ambiente é necessária.

Cada push na branch principal publica em produção. Também é possível publicar pela CLI:

```bash
npx vercel --prod
```

## Onde mexer

| O quê | Arquivo |
| --- | --- |
| Ordem e tempos da sequência | `src/components/intro-sequence.tsx` |
| Animação da logo | `src/components/logo-reveal.tsx` |
| Transição de pixels (tamanho, cor, velocidade) | `src/components/pixel-curtain.tsx` |
| Conteúdo da página | `src/components/landing.tsx` |
| Cores da marca | `src/app/globals.css` |

## Sobre os arquivos de logo

- `public/logos/logo-lettering-bw.png` é derivada do arquivo original, que tinha o xadrez de "transparência" gravado nos pixels. O fundo foi removido e as margens vazias foram cortadas.
- `src/app/favicon.ico` é derivado de `logo-symbol.ico`, em formato quadrado e com os tamanhos 16, 32, 48 e 256.
