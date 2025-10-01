import { WalletBag } from '@/types/walletBag';
import CryptoJS from 'crypto-js';

/**
 * Encrypts sensitive data using AES-256 with password
 * @param data - The data to encrypt (private key, seed phrase, etc.)
 * @param password - User's password for encryption
 * @returns Encrypted data as base64 string
 */
export const encryptData = (data: string, password: string): string => {
  try {
    const encrypted = CryptoJS.AES.encrypt(data, password).toString();
    return encrypted;
  } catch (error) {
    console.error('Encryption error:', error);
    throw new Error('Failed to encrypt data');
  }
};

/**
 * Decrypts sensitive data using AES-256 with password
 * @param encryptedData - The encrypted data (base64 string)
 * @param password - User's password for decryption
 * @returns Decrypted data as string
 */
export const decryptData = (
  encryptedData: string,
  password: string
): string => {
  try {
    const decrypted = CryptoJS.AES.decrypt(encryptedData, password);
    const result = decrypted.toString(CryptoJS.enc.Utf8);

    if (!result) {
      throw new Error('Invalid password or corrupted data');
    }

    return result;
  } catch (error) {
    console.error('Decryption error:', error);
    throw new Error('Failed to decrypt data - check your password');
  }
};

/**
 * Hashes a password using PBKDF2 for storage
 * @param password - The password to hash
 * @returns Hashed password
 */
export const hashPassword = (password: string): string => {
  try {
    const salt =
      import.meta.env.VITE_PASSWORD_SALT || 'wallet-bag-default-salt-2024';
    const hash = CryptoJS.PBKDF2(password, salt, {
      keySize: 256 / 32,
      iterations: 10000,
    }).toString();
    return hash;
  } catch (error) {
    console.error('Password hashing error:', error);
    throw new Error('Failed to hash password');
  }
};

/**
 * Verifies a password against its hash
 * @param password - The password to verify
 * @param hash - The stored hash
 * @returns True if password matches
 */
export const verifyPassword = (password: string, hash: string): boolean => {
  try {
    const salt =
      import.meta.env.VITE_PASSWORD_SALT || 'wallet-bag-default-salt-2024';
    const computedHash = CryptoJS.PBKDF2(password, salt, {
      keySize: 256 / 32,
      iterations: 10000,
    }).toString();
    return computedHash === hash;
  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
};

/**
 * Encrypts wallet data with password
 * @param walletData - The wallet data to encrypt
 * @param password - User's password
 * @returns Encrypted wallet data
 */
export const encryptWalletData = (walletData: any, password: string) => {
  try {
    // Encrypt sensitive fields
    const encryptedData = {
      ...walletData,
      mnemonic: encryptData(walletData.mnemonic, password),
      privateKeysEth: walletData.privateKeysEth?.map((key: any) => ({
        ...key,
        key: encryptData(key.key, password),
      })),
      privateKeysSol: walletData.privateKeysSol?.map((key: any) => ({
        ...key,
        key: encryptData(key.key, password),
      })),
    };

    return encryptedData;
  } catch (error) {
    console.error('Wallet encryption error:', error);
    throw new Error('Failed to encrypt wallet data');
  }
};

/**
 * Decrypts wallet data with password
 * @param encryptedWalletData - The encrypted wallet data
 * @param password - User's password
 * @returns Decrypted wallet data
 */
export const decryptWalletData = (
  encryptedWalletData: any,
  password: string
) => {
  try {
    // First verify the password
    if (!verifyPassword(password, encryptedWalletData.password)) {
      throw new Error('Invalid password');
    }

    // Decrypt sensitive fields
    const decryptedData = {
      ...encryptedWalletData,
      mnemonic: decryptData(encryptedWalletData.mnemonic, password),
      privateKeysEth: encryptedWalletData.privateKeysEth?.map((key: any) => ({
        ...key,
        key: decryptData(key.key, password),
      })),
      privateKeysSol: encryptedWalletData.privateKeysSol?.map((key: any) => ({
        ...key,
        key: decryptData(key.key, password),
      })),
    };

    return decryptedData;
  } catch (error) {
    console.error('Wallet decryption error:', error);
    throw new Error('Failed to decrypt wallet data - check your password');
  }
};

/**
 * Verifies wallet password without decrypting data
 * @param walletData - The wallet data
 * @param password - User's password
 * @returns True if password is correct
 */
export const verifyWalletPassword = (
  walletData: WalletBag,
  password: string
): boolean => {
  try {
    return verifyPassword(password, walletData.password);
  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
};
