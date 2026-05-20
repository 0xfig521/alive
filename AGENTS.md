<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.

<!--VITE PLUS END-->

# Alive - Living Object Protocol

Sui-native protocol where onchain objects evolve, mutate, and form relationships. React frontend + Sui Move smart contracts.

## Quick Start

```bash
vp install
vp dev --host 127.0.0.1
```

Dev server at `http://127.0.0.1:5173/`.

## Architecture

```
src/
├── App.tsx              # All routes, pages, and UI components (single file)
├── main.tsx             # React root with DAppKitProvider, QueryClientProvider, BrowserRouter
├── lib/sui.ts           # Sui client setup, dAppKit config, PTB builder for minting
├── lib/i18n.ts          # i18n configuration with react-i18next
├── stores/world.store.ts # Zustand store with 3s lifecycle tick simulation
├── hooks/use-lifecycle.ts # Interval hook driving lifecycle ticks
├── data/alive.ts        # Demo data (objects, relationships, mutations)
├── types.ts             # LivingObject, Relationship, MutationEvent, WorldEvent types
├── locales/             # i18n translation files
│   ├── en/common.json   # English translations
│   └── zh/common.json   # Chinese translations
└── components/
    ├── wallet/          # Wallet connect button and mint transaction UI
    └── LanguageSwitcher.tsx # Language toggle component

move/
├── sources/protocol.move # LivingObject, Relationship, MutationEvent structs + capability-gated functions
├── Move.toml             # Package config (edition 2024, no dependencies)
└── Published.toml        # Testnet deployment metadata
```

## Sui Testnet

Package deployed at `0xb05bd36d66d31216d696d4eb0770c9338f19af32de5c24952c339ca55c162cd0`.

Required env vars in `.env.local`:

```
VITE_SUI_NETWORK=testnet
VITE_ALIVE_PACKAGE_ID=0xb05bd36d66d31216d696d4eb0770c9338f19af32de5c24952c339ca55c162cd0
```

### Move Commands

```bash
cd move
sui move build                                          # Build locally
SSL_CERT_FILE=/opt/homebrew/etc/ca-certificates/cert.pem sui client publish move --gas-budget 100000000  # Publish fresh
```

## Key Patterns

- **Single-file UI**: `App.tsx` contains all routes, pages, and components. Do not split without reason.
- **Zustand store**: `useWorldStore` manages objects, events, mutations, selectedId, and lifecycle tick logic.
- **Lifecycle tick**: 3-second interval in `useLifecycle` hook updates energy, age, mood, position, and generates events/mutations.
- **Sui integration**: `@mysten/dapp-kit-react` for wallet connection; `buildCreateObjectTransaction()` in `src/lib/sui.ts` constructs PTB for minting.
- **Demo mode**: All data is deterministic local state. Production would replace `src/data/alive.ts` with API calls.
- **i18n**: react-i18next with browser language detection. Use `useTranslation()` hook and `t('key')` for all UI text.

## Verification

```bash
vp check   # Format + lint (Oxlint with type-aware rules)
vp build   # tsc -b && vp build
vp test    # Currently no tests - add when backend API contract stabilizes
```

## Production Integration Points

1. Replace `src/data/alive.ts` with API from Bun + Hono backend
2. Move lifecycle tick to SSE stream (`/api/events/stream`)
3. Use `ProtocolCap` from relayer for `update_lifecycle`, `create_relationship`, `create_mutation_event`
4. Query object IDs from testnet events instead of demo IDs
