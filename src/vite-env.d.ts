/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ALIVE_PACKAGE_ID?: string;
  readonly VITE_SUI_NETWORK?: "testnet" | "mainnet";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
