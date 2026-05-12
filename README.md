Cloned from https://github.com/algolia/instantsearch/tree/master/examples/react/next-app-router

Changes:

- Added `cacheComponents: true` to `next.config.ts`
- Removed `export const dynamic = 'force-dynamic';` from all pages
- Added `import Link from "next/link"` to use `components/Hit.tsx`
- Added `app/view/[hitId]/page.tsx`