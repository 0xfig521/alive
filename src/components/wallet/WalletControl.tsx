import { ConnectButton } from "@mysten/dapp-kit-react/ui";
import {
  useCurrentAccount,
  useCurrentNetwork,
  useCurrentWallet,
  useDAppKit,
} from "@mysten/dapp-kit-react";
import { ShieldCheck, Wallet } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { buildCreateObjectTransaction, hasAlivePackageId } from "../../lib/sui";
import { useWorldStore } from "../../stores/world.store";

export function WalletControl() {
  const { t } = useTranslation();
  const account = useCurrentAccount();
  const wallet = useCurrentWallet();
  const network = useCurrentNetwork();

  return (
    <div className="wallet-control">
      <ConnectButton className="wallet-connect" />
      <div className="wallet-readout">
        <ShieldCheck size={14} />
        <span>{account ? compactAddress(account.address) : t("wallet.notConnected")}</span>
        <small>
          {wallet?.name ?? t("wallet.suiWallet")} · {network}
        </small>
      </div>
    </div>
  );
}

export function MintSelectedObjectButton() {
  const { t } = useTranslation();
  const dAppKit = useDAppKit();
  const account = useCurrentAccount();
  const selectedId = useWorldStore((state) => state.selectedId);
  const object = useWorldStore((state) => state.objects.find((item) => item.id === selectedId));
  const [status, setStatus] = useState(t("wallet.readyForTestnet"));
  const disabled = !account || !object || !hasAlivePackageId();

  async function mintSelectedObject() {
    if (!account || !object) {
      return;
    }

    setStatus(t("wallet.waitingSignature"));
    try {
      const transaction = buildCreateObjectTransaction(object, account.address);
      const result = await dAppKit.signAndExecuteTransaction({ transaction });
      if (result.FailedTransaction) {
        throw new Error(
          result.FailedTransaction.status.error?.message ?? t("wallet.transactionFailed"),
        );
      }
      setStatus(t("wallet.mintedOnTestnet", { digest: result.Transaction.digest }));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t("wallet.transactionFailed"));
    }
  }

  return (
    <div className="mint-box">
      <button type="button" onClick={mintSelectedObject} disabled={disabled}>
        <Wallet size={16} />
        {t("wallet.mintButton")}
      </button>
      <p>
        {!account
          ? t("wallet.connectFirst")
          : hasAlivePackageId()
            ? status
            : t("wallet.setPackageId")}
      </p>
    </div>
  );
}

function compactAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}
