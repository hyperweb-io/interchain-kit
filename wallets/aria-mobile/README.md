# @interchain-kit/aria-mobile

Aria Mobile connects Cosmos dApps through WalletConnect. On desktop, scan the pairing QR code with Aria. On Android or iOS, use **Open in Aria Mobile** to open the installed app.

```ts
import { ariaMobile } from '@interchain-kit/aria-mobile';

const wallets = [ariaMobile];
```

Pass `wallets` to your Interchain Kit provider. To supply your own dApp WalletConnect settings, instantiate `new AriaMobile(walletConnectOptions)` instead. The connector uses the standard Cosmos WalletConnect methods for accounts, Amino signing, and Direct signing.
