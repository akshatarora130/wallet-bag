import { decryptWalletData, verifyWalletPassword } from './encryption';

/**
 * Loads and decrypts wallet data from Chrome storage
 * @param password - User's password
 * @returns Decrypted wallet data
 */
export const loadWalletData = async (password: string) => {
  try {
    // Get encrypted wallet data from Chrome storage
    const result = await chrome.storage.local.get('walletBag');
    const encryptedWalletData = result.walletBag;

    if (!encryptedWalletData) {
      throw new Error('No wallet found');
    }

    // Decrypt the wallet data
    const decryptedWalletData = decryptWalletData(
      encryptedWalletData,
      password
    );

    return decryptedWalletData;
  } catch (error) {
    console.error('Error loading wallet data:', error);
    throw error;
  }
};

/**
 * Verifies if the provided password is correct for the stored wallet
 * @param password - User's password
 * @returns True if password is correct
 */
export const verifyStoredWalletPassword = async (
  password: string
): Promise<boolean> => {
  try {
    // Get encrypted wallet data from Chrome storage
    const result = await chrome.storage.local.get('walletBag');
    const walletData = result.walletBag;

    if (!walletData) {
      return false;
    }

    // Verify password without decrypting
    return verifyWalletPassword(walletData, password);
  } catch (error) {
    console.error('Error verifying wallet password:', error);
    return false;
  }
};

/**
 * Checks if a wallet exists in storage
 * @returns True if wallet exists
 */
export const walletExists = async (): Promise<boolean> => {
  try {
    const result = await chrome.storage.local.get('walletBag');
    return !!result.walletBag;
  } catch (error) {
    console.error('Error checking wallet existence:', error);
    return false;
  }
};
