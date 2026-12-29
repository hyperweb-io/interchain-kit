import { CosmosWallet, ExtensionWallet } from '@interchain-kit/core';

import { spiderVaultExtensionInfo } from './registry';

export * from './registry';

const spiderVaultWallet = new ExtensionWallet(spiderVaultExtensionInfo);

spiderVaultWallet.setNetworkWallet(
  'cosmos',
  new CosmosWallet(spiderVaultExtensionInfo)
);

export { spiderVaultWallet };
