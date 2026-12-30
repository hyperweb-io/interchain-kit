import { WCCosmosWallet, WCWallet } from '@interchain-kit/core';

import { ariaMobileInfo } from './registry';

type Chain = Parameters<WCWallet['addChain']>[0];

export class AriaMobile extends WCWallet {
  constructor(walletConnectOptions?: ConstructorParameters<typeof WCWallet>[1]) {
    super(ariaMobileInfo, {
      ...walletConnectOptions,
      customStoragePrefix: ariaMobileInfo.name,
    });
    this.setNetworkWallet('cosmos', new WCCosmosWallet());
  }

  setChainMap(chains: Chain[]): void {
    super.setChainMap(chains.filter((chain) => chain.chainType === 'cosmos'));
  }

  addChain(chain: Chain): void {
    if (chain.chainType === 'cosmos') {
      super.addChain(chain);
    }
  }

  async connect(chainId: string): Promise<void> {
    this.getChainById(chainId);
    await super.connect(chainId);
  }
}

export const ariaMobile = new AriaMobile();
