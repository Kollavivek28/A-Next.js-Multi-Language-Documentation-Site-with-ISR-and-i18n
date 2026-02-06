# Documentation Portal

Modern, multi-language documentation portal built with Next.js, Tailwind CSS, ISR, and a client-side search experience. The site includes a collapsible sidebar, theme switcher, language switcher, version selector, table of contents, feedback widget, and an API reference powered by Swagger UI.

## Features

- Hybrid rendering with ISR for documentation pages
- Locale-based routing using `next-i18next`
- Search with FlexSearch
- Theme switching (light/dark)
- Versioned documentation content
- API reference page using a sample OpenAPI 3.0 spec
- Dockerfile and docker-compose for containerized runs

## Project Structure

- `_docs/`: Markdown documentation content by locale and version
- `public/locales/`: UI translations for en/es/fr/de
- `public/openapi.json`: Sample OpenAPI specification
- `src/pages/docs/[version]/[...slug].tsx`: ISR docs route
- `src/pages/api-reference.tsx`: Swagger UI API reference
- `src/components/`: Reusable UI components

## Getting Started (Local)

```bash
npm install
npm run dev
```

The site runs on port 3000.

## Getting Started (Docker)

```bash
docker compose up --build
```

## Environment Variables

Copy `.env.example` to `.env.local` and adjust values as needed.

## Notes

- Documentation content is regenerated with ISR using `NEXT_PUBLIC_DOCS_REVALIDATE`.
- Update the OpenAPI spec at `public/openapi.json` to match your API.
