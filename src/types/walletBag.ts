export interface WalletBag {
  password: string;
  mnemonic: string;
  publicKeysSol: Keys[];
  publicKeysEth: Keys[];
  privateKeysSol: Keys[];
  privateKeysEth: Keys[];
}

export interface Keys {
  key: string;
  index: number;
}
