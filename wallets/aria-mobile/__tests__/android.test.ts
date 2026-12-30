import { ariaMobileInfo } from '../src/registry';

it('offers the public Play listing without forwarding the pairing URI to the store', () => {
  const store = 'https://play.google.com/store/apps/details?id=org.orchestralabs.ariawallet';
  expect(ariaMobileInfo.downloads).toContainEqual({ device: 'mobile', os: 'android', link: store });
  const uri = 'wc:abcd@2?relay-protocol=irn&symKey=fixture%25value';
  const link = ariaMobileInfo.walletConnectLink!.android!.replace('{wc-uri}', encodeURIComponent(uri));
  const target = new URL(link);
  expect(target.protocol).toBe('intent:');
  expect(target.hostname).toBe('wc');
  expect(target.searchParams.get('uri')).toBe(uri);
  expect(target.hash).toBe(
    `#Intent;package=org.orchestralabs.ariawallet;scheme=ariawallet;S.browser_fallback_url=${encodeURIComponent(store)};end;`
  );
});
