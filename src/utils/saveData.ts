import { ethereumPath, solanaPath } from '@/constants/path';
import { networks } from '@/types/networks';
import { Keys, WalletBag } from '@/types/walletBag';
import { Keypair } from '@solana/web3.js';
import { mnemonicToSeedSync } from 'bip39';
import { derivePath } from 'ed25519-hd-key';
import { encodeBase58, HDNodeWallet } from 'ethers';
import nacl from 'tweetnacl';
import { hashPassword, encryptWalletData } from './encryption';

const generateKeys = (mnemonic: string, net: networks[]) => {
  const publicKeysEth: Keys[] = [];
  const publicKeysSol: Keys[] = [];
  const privateKeysEth: Keys[] = [];
  const privateKeysSol: Keys[] = [];

  for (const network of net) {
    if (network === networks.SOLANA) {
      const keyPair = generateKeyPair(mnemonic, 0, networks.SOLANA);
      publicKeysSol.push({ key: keyPair?.publicKey || '', index: 0 });
      privateKeysSol.push({ key: keyPair?.privateKey || '', index: 0 });
    }
    if (network === networks.ETHEREUM) {
      const keyPair = generateKeyPair(mnemonic, 0, networks.ETHEREUM);
      publicKeysEth.push({ key: keyPair?.publicKey || '', index: 0 });
      privateKeysEth.push({ key: keyPair?.privateKey || '', index: 0 });
    }
  }
  return { publicKeysEth, publicKeysSol, privateKeysEth, privateKeysSol };
};

export const generateKeyPair = (mnemonic: string, index: number, net: networks) => {
  if (net === networks.SOLANA) {
    const path = solanaPath.replace('x', index.toString());
    const seed = mnemonicToSeedSync(mnemonic);
    const derivedSeed = derivePath(path, seed.toString('hex')).key;

    const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
    const keyPair = Keypair.fromSecretKey(secret);
    const publicKey = keyPair.publicKey.toBase58();
    const privateKey = keyPair.secretKey;
    const privateKeyBase58 = encodeBase58(privateKey);

    return {
      publicKey: publicKey,
      privateKey: privateKeyBase58,
    };
  }

  if (net === networks.ETHEREUM) {
    const path = ethereumPath.replace('x', index.toString());
    const wallet = HDNodeWallet.fromPhrase(mnemonic, '', path);
    const publicKey = wallet.address;
    const privateKey = wallet.privateKey;

    return { publicKey: publicKey, privateKey: privateKey };
  }
};

export const saveWalletData = async (
  password: string,
  mnemonic: string,
  networks: networks[]
) => {
  try {
    const { publicKeysSol, publicKeysEth, privateKeysSol, privateKeysEth } =
      generateKeys(mnemonic, networks);

    // Hash the password for storage
    const hashedPassword = hashPassword(password);

    // Create comprehensive wallet data
    const walletData: WalletBag = {
      password: hashedPassword, // Store hashed password
      mnemonic: mnemonic, // Will be encrypted
      publicKeysSol: publicKeysSol, // Public keys can be stored as-is
      publicKeysEth: publicKeysEth, // Public keys can be stored as-is
      privateKeysSol: privateKeysSol, // Will be encrypted
      privateKeysEth: privateKeysEth, // Will be encrypted
    };

    // Encrypt sensitive data (mnemonic and private keys)
    const encryptedWalletData = encryptWalletData(walletData, password);


    // Save the encrypted wallet data to Chrome storage
    await chrome.storage.local.set({ walletBag: encryptedWalletData });
    console.log('Wallet data saved successfully');
  } catch (error) {
    console.error('Error saving wallet data:', error);
    window.close();
  }
};
