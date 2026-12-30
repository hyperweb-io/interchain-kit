import { Wallet } from '@interchain-kit/core';

import { ICON } from './constant';

const androidPackage = 'org.orchestralabs.ariawallet';
const playStore = `https://play.google.com/store/apps/details?id=${androidPackage}`;
const androidIntent = `#Intent;package=${androidPackage};scheme=ariawallet;S.browser_fallback_url=${encodeURIComponent(playStore)};end;`;
const pairingTarget = 'wc?uri={wc-uri}';

export const ariaMobileInfo: Wallet = {
  name: 'aria-mobile',
  prettyName: 'Aria Mobile',
  mode: 'wallet-connect',
  downloads: [{ device: 'mobile', os: 'android', link: playStore }],
  logo: ICON,
  walletConnectLink: {
    ios: `ariawallet://${pairingTarget}`,
    android: `intent://${pairingTarget}${androidIntent}`,
  },
};
