# @interchain-kit/spider-vault-extension

Spider Vault browser extension wallet adapter for [Interchain Kit](https://github.com/hyperweb-io/interchain-kit).

Spider Vault is a non-custodial multichain wallet for [LUXA Network](https://luxaecosystem.xyz) and the Cosmos ecosystem. This package connects dApps to `window.spiderVault` using the standard Interchain Kit wallet interface.

## Install

```sh
npm install @interchain-kit/spider-vault-extension @interchain-kit/react
```

## Usage

```tsx
import { ChainProvider } from '@interchain-kit/react';
import { spiderVaultWallet } from '@interchain-kit/spider-vault-extension';

export function App() {
  return (
    <ChainProvider
      chains={chains}
      assetLists={assetLists}
      wallets={[spiderVaultWallet]}
    >
      {/* your app */}
    </ChainProvider>
  );
}
```

## Links

- Website: https://luxaecosystem.xyz/vault
- Chrome Web Store: https://chromewebstore.google.com/detail/spider-vault/jfhaclclifggggclkpeakpgddohpdbmm
- Firefox Add-ons: https://addons.mozilla.org/firefox/addon/spider_vault/
- Android APK: https://luxaecosystem.xyz/download
- Source / Releases: https://github.com/luxaecosystem/Spider-Vault

## How it works

The adapter detects Spider Vault via `window.spiderVault` (`spiderVault.isSpiderVault`), listens for `luxa#accountsChanged`, and delegates to the standard `CosmosWallet` implementation (`enable`, `getKey`, `signAmino`, `signDirect`, `signArbitrary`, etc.).
