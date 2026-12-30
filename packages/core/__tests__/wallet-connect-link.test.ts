import { getWalletConnectPairingLink } from '../src/utils/wallet-connect';

describe('getWalletConnectPairingLink', () => {
  const wallet = {
    name: 'test-wallet',
    prettyName: 'Test Wallet',
    mode: 'wallet-connect' as const,
    walletConnectLink: {
      ios: 'test-wallet://wc?uri={wc-uri}',
      android: 'intent://wc?uri={wc-uri}#Intent;package=org.test.wallet;scheme=test-wallet;end;',
    },
  };
  const uri = 'wc:abcd@2?relay-protocol=irn&symKey=fixture%25value';

  it.each(['android', 'ios'])('encodes the whole WalletConnect URI on %s', (os) => {
    const link = getWalletConnectPairingLink(wallet, uri, os)!;
    expect(new URL(link).searchParams.get('uri')).toBe(uri);
  });

  it('allows QR-only wallets and desktop browsers to use the QR code', () => {
    expect(getWalletConnectPairingLink(wallet, uri, 'macos')).toBeUndefined();
    expect(
      getWalletConnectPairingLink({ ...wallet, walletConnectLink: undefined }, uri, 'ios')
    ).toBeUndefined();
  });
});
