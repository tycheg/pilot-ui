# Theya, packed

The Theya design system (https://github.com/msstewie-afk/theya-design-system,
Apache License 2.0, see `LICENSE` and `NOTICE`) for the rider app's catalog
(`catalogs/theya`). Theya is not on the public npm yet, so the packages are
packed here from a checkout:

| Package | Version | From |
|---|---|---|
| `@theya/shadcn` | 0.7.2 | commit `722bf7d5` (2026-12-06) |
| `@theya/tokens` | 0.7.1 | the same commit; it holds `theya-theme` |

To update, in a checkout of Theya at the new commit:

```
pnpm install --frozen-lockfile
pnpm --filter @theya/shadcn run build
(cd packages/theya-shadcn && pnpm pack --pack-destination <this directory>)
(cd packages/tokens && pnpm pack --pack-destination <this directory>)
```

then point `package.json` at the new archives, `npm install`, and rebuild the
theme: `npm run theme`. When Theya is published, depend on it from npm instead.
