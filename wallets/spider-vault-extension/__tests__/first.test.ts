import { spiderVaultWallet } from '../src';

describe('Spider Vault extension', () => {
  it('exposes correct wallet metadata', () => {
    expect(spiderVaultWallet.info.name).toBe('spider-vault-extension');
    expect(spiderVaultWallet.info.prettyName).toBe('Spider Vault');
    expect(spiderVaultWallet.info.mode).toBe('extension');
    expect(spiderVaultWallet.info.windowKey).toBe('spiderVault');
    expect(spiderVaultWallet.info.cosmosKey).toBe('spiderVault');
    expect(spiderVaultWallet.info.keystoreChange).toBe('luxa#accountsChanged');
    expect(spiderVaultWallet.info.walletIdentifyKey).toBe(
      'spiderVault.isSpiderVault'
    );
    expect(spiderVaultWallet.info.logo).toMatch(/^data:image\/png;base64,/);
    expect(spiderVaultWallet.info.downloads).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          browser: 'chrome',
          link: 'https://chromewebstore.google.com/detail/spider-vault/jfhaclclifggggclkpeakpgddohpdbmm',
        }),
        expect.objectContaining({
          browser: 'firefox',
          link: 'https://addons.mozilla.org/firefox/addon/spider_vault/',
        }),
        expect.objectContaining({
          os: 'android',
          link: 'https://spidervault.app/get#mobile',
        }),
      ])
    );
  });
});
