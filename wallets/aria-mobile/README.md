# @interchain-kit/aria-mobile

Aria Mobile connects Cosmos dApps through WalletConnect. On desktop, scan the pairing QR code with Aria. On Android, install [Aria Wallet from Google Play](https://play.google.com/store/apps/details?id=org.orchestralabs.ariawallet). Choose **Open in Aria Mobile** to review the connection. If you just installed the wallet, finish setup and start a new connection from the dApp.

```ts
import { ariaMobile } from '@interchain-kit/aria-mobile';

const wallets = [ariaMobile];
```

Pass `wallets` to your Interchain Kit provider. To supply your own dApp WalletConnect settings, instantiate `new AriaMobile(walletConnectOptions)` instead. The connector uses the standard Cosmos WalletConnect methods for accounts, Amino signing, and Direct signing.
