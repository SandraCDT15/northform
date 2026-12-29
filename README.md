This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Static export and GitHub Pages

`npm run build` creates the static site in `out/`. The project is configured for
GitHub Pages project sites; the GitHub Actions workflow builds with
`NEXT_PUBLIC_BASE_PATH` set to the repository name. Leave this variable unset
for local development at the root URL. Next.js applies `basePath` to links
created with `next/link`; paths to files in `public/` must include the same
prefix explicitly.

For large local photographs, put optimized files in `public/images/` and use
`next/image` with a `sizes` prop. Prefix public image paths explicitly because
Next.js does not add `basePath` to `next/image` sources:

```tsx
const basePath = process.env.NEXT_PUBLIC_BASE_PATH
  ? `/${process.env.NEXT_PUBLIC_BASE_PATH.replace(/^\/+|\/+$/g, "")}`
  : "";

<Image
  src={`${basePath}/images/studio.avif`}
  alt="Studio exterior"
  width={1920}
  height={1280}
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

The local image loader expects pre-generated width variants alongside the
original source:
`studio-320.avif`, `studio-480.avif`, `studio-640.avif`, `studio-768.avif`,
`studio-1024.avif`, `studio-1280.avif`, `studio-1600.avif`, and
`studio-1920.avif`. It emits responsive `srcset` URLs for those static files;
no image optimization server or external service is used.

Static export cannot provide request-time server features or Next.js's default
image optimization API. Ensure any future routes and data are statically
renderable. In repository settings, configure GitHub Pages to deploy from
GitHub Actions.

## Shared UI

The primitives in `components/ui` use the global design tokens:

- `Container`: centered wrapper with `width="wide"`, `"content"` (default), or
  `"prose"`.
- `Section`: semantic section with `background="primary"` (default) or
  `"secondary"` and a matching `container` width. Set `container={false}` to
  provide your own layout. Give sections an accessible name when appropriate.
- `Button`: `variant="primary"` (default) or `"secondary"`; renders a native
  button by default, or a Next.js link when `href` is provided. Use `disabled`
  only for native buttons.
- `TextLink`: Next.js link with `variant="inline"` (default) or
  `"navigation"`. Use it for internal routes, page anchors, or external URLs.

The existing focus-visible and reduced-motion global styles apply to these
components. `next/link` handles the configured base path for internal routes.

The site header links to `#work`, `#studio`, `#services`, and `#contact`;
those section IDs will be supplied by future landing-page milestones. Its
mobile menu is a non-modal disclosure, so it does not lock page scrolling.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
