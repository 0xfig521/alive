# Alive

Living Object Protocol MVP built with Vite+, React, TypeScript, Zustand, React Router, TanStack Query, Framer Motion, React Flow, and Sui-facing UI primitives.

Alive demonstrates onchain objects as living entities: they age, change mood, mutate, emit AI-style thoughts, and form relationship edges. This MVP runs in demo mode with deterministic local state so judges can understand the product thesis without requiring a deployed backend or Move package.

## Run

```bash
vp install
vp dev --host 127.0.0.1
```

The dev server defaults to `http://127.0.0.1:5173/`.

## Sui Testnet

The Alive Move package has been published to Sui testnet:

```text
Package ID: 0xb05bd36d66d31216d696d4eb0770c9338f19af32de5c24952c339ca55c162cd0
ProtocolCap: 0x83ea73fec3023703ef3f210abcb04c8a4c4430abcd85747fcc5b13fea2cc1195
Publish digest: AT1dSPQimawwm7Hfuqcmfmq8RLbyw4VfQUecL7cQxz9h
Publisher: 0x366c943c11a541396fe586f8179a6fd1c237064b9bfd44cb7efd7255dad91314
```

Frontend testnet configuration lives in `.env.local`:

```bash
VITE_SUI_NETWORK=testnet
VITE_ALIVE_PACKAGE_ID=0xb05bd36d66d31216d696d4eb0770c9338f19af32de5c24952c339ca55c162cd0
```

Build the Move package locally:

```bash
cd move
sui move build
```

Publish a fresh package if needed:

```bash
SSL_CERT_FILE=/opt/homebrew/etc/ca-certificates/cert.pem sui client publish move --gas-budget 100000000
```

## Verify

```bash
vp check
vp build
vp test
```

`vp test` currently reports no test files. Add tests once the backend API contract or lifecycle reducer is promoted from demo mode to production logic.

## Implemented MVP Surface

- Living object world canvas with pulsing mutable objects
- Realtime lifecycle simulation through a Zustand store
- Object inspector with energy, reputation, age, mood, stage, DNA, thought, and Sui object ID
- Object grid with selectable active state
- Realtime ecosystem feed
- Mutation event feed
- React Flow relationship graph
- Routes for Objects, World, Relationships, Mutations, and Object Detail
- Responsive desktop and mobile layouts
- Sui dApp Kit React wallet connection on testnet
- Wallet-signed PTB to mint the selected demo object through `alive::protocol::create_object`
- Sui Move package with `LivingObject`, `Relationship`, `MutationEvent`, lifecycle events, and capability-gated relayer functions

## Production Integration Points

- Replace `src/data/alive.ts` with API-backed data from the Bun + Hono service.
- Move lifecycle tick logic from `src/stores/world.store.ts` to `/api/events/stream` SSE updates.
- Use `ProtocolCap` from the relayer backend for `update_lifecycle`, `create_relationship`, and `create_mutation_event`.
- Replace demo Sui IDs with queried object IDs from testnet events.
