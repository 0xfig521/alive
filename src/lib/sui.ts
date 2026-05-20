import { createDAppKit } from "@mysten/dapp-kit-react";
import { SuiGrpcClient } from "@mysten/sui/grpc";
import { Transaction } from "@mysten/sui/transactions";
import type { LivingObject } from "../types";

export const ALIVE_PACKAGE_ID = import.meta.env.VITE_ALIVE_PACKAGE_ID ?? "";
export const SUI_NETWORK = import.meta.env.VITE_SUI_NETWORK ?? "testnet";

const GRPC_URLS = {
  testnet: "https://fullnode.testnet.sui.io:443",
  mainnet: "https://fullnode.mainnet.sui.io:443",
} as const;

export const dAppKit = createDAppKit({
  networks: ["testnet", "mainnet"],
  defaultNetwork: SUI_NETWORK,
  createClient: (network) => new SuiGrpcClient({ network, baseUrl: GRPC_URLS[network] }),
  autoConnect: true,
  storage: window.localStorage,
  storageKey: "alive_dappkit",
});

declare module "@mysten/dapp-kit-react" {
  interface Register {
    dAppKit: typeof dAppKit;
  }
}

export function hasAlivePackageId() {
  return ALIVE_PACKAGE_ID.startsWith("0x");
}

export function buildCreateObjectTransaction(object: LivingObject, recipient: string) {
  if (!hasAlivePackageId()) {
    throw new Error("VITE_ALIVE_PACKAGE_ID is not configured");
  }

  const tx = new Transaction();
  const created = tx.moveCall({
    target: `${ALIVE_PACKAGE_ID}::protocol::create_object`,
    arguments: [
      tx.pure.u64(object.energy),
      tx.pure.u8(moodToCode(object.mood)),
      tx.pure.vector("u8", textBytes(object.dna.join("|"))),
      tx.pure.vector("u8", textBytes(object.personality.join("|"))),
      tx.pure.u64(Date.now()),
    ],
  });

  tx.transferObjects([created], recipient);
  return tx;
}

function moodToCode(mood: LivingObject["mood"]) {
  const codes: Record<LivingObject["mood"], number> = {
    calm: 0,
    curious: 1,
    bonded: 2,
    lonely: 3,
    volatile: 4,
    feral: 5,
  };

  return codes[mood];
}

function textBytes(value: string) {
  return [...new TextEncoder().encode(value)];
}
