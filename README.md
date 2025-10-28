## Next.js + Tailwind CSS Template

This repository is set up as a reusable starting point for new Next.js projects. It ships with:

- Next.js 16 (App Router) and React 19
- Tailwind CSS 4 configured with the new `@tailwindcss/postcss` plugin
- TypeScript, ESLint 9, and Prettier with the Tailwind plugin
- Turbopack config prepped for monorepo-friendly roots

## Getting Started

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Start the development server:

   ```bash
    pnpm dev
   ```

   Then visit [http://localhost:3000](http://localhost:3000).

3. Run linting or production builds when needed:

   ```bash
   pnpm lint
   pnpm build
   pnpm start
   ```

## Using This Repo as a Template

1. Push this repository to GitHub.
2. In the GitHub UI, go to **Settings → Template repository** and enable the checkbox.
3. (Optional) Adjust the default branch and add topic tags like `template`, `nextjs`, or `tailwind`.
4. When you need a fresh project, click **Use this template** on GitHub and create a new repo.

### Post-Clone Checklist

- Update `package.json` (`name`, `description`, `repository`, etc.).
- Replace the example content in `app/page.tsx` and `app/globals.css`.
- If you need a custom Tailwind config, extend `tailwind.config.ts` or add additional layers to `app/globals.css`.
- Configure environment variables in `.env.local` if your project needs them.

## Deployment

Deploy using your preferred provider (Vercel works out of the box). For Vercel, simply link the repo and select the appropriate branch; the default build command (`pnpm build`) and output directory (`.next`) are already compatible.

## Helpful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS 4 Upgrade Guide](https://tailwindcss.com/docs/upgrade-guide)
- [TypeScript Handbooks](https://www.typescriptlang.org/docs/)
