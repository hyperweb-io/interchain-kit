import { Wallet } from '@interchain-kit/core';

import { ICON } from './constant';

const pairingTarget = 'wc?uri={wc-uri}';

export const ariaMobileInfo: Wallet = {
  name: 'aria-mobile',
  prettyName: 'Aria Mobile',
  mode: 'wallet-connect',
  logo: ICON,
  walletConnectLink: {
    ios: `ariawallet://${pairingTarget}`,
    android: `intent://${pairingTarget}#Intent;package=org.orchestralabs.ariawallet;scheme=ariawallet;end;`,
  },
};
