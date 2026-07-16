// Lets `import "./globals.css"` type-check as a side-effect import.
// Without this, `tsc --noEmit` fails with TS2882 on newer TypeScript
// versions, even though `next build`/`next dev` (which use SWC, not tsc)
// compile fine — confirmed by actually running `npm run type-check`.
declare module "*.css";
