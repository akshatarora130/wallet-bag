import { useState } from 'react';
import { WalletBag } from '@/types/walletBag';
import { networks } from '@/types/networks';
import { decryptWalletData, verifyWalletPassword } from '@/utils/encryption';
import { generateKeyPair } from '@/utils/saveData';
import {
  IoClose,
  IoChevronDown,
  IoCheckmark,
  IoCopyOutline,
  IoEllipsisVertical,
  IoAdd,
  IoEyeOff,
} from 'react-icons/io5';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  walletBag: WalletBag;
  onWalletUpdate: (updatedWalletBag: WalletBag) => void;
}

const SettingsModal = ({
  isOpen,
  onClose,
  walletBag,
  onWalletUpdate,
}: SettingsModalProps) => {
  const [selectedNetwork, setSelectedNetwork] = useState<networks>(
    networks.SOLANA
  );
  const [showNetworkDropdown, setShowNetworkDropdown] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [privateKeyPassword, setPrivateKeyPassword] = useState('');
  const [privateKeyPasswordError, setPrivateKeyPasswordError] = useState('');
  const [showPrivateKeys, setShowPrivateKeys] = useState<{
    [key: string]: boolean;
  }>({});
  const [showPrivateKeyPrompt, setShowPrivateKeyPrompt] = useState<{
    [key: string]: boolean;
  }>({});
  const [showAddWallet, setShowAddWallet] = useState(false);
  const [isAddingWallet, setIsAddingWallet] = useState(false);
  const [decryptedPrivateKeys, setDecryptedPrivateKeys] = useState<{
    [key: string]: string;
  }>({});

  if (!isOpen) return null;

  const getNetworkInfo = (network: networks) => {
    switch (network) {
      case networks.SOLANA:
        return {
          name: 'Solana',
          logo: (
            <img src="/sol.png" alt="Solana" className="w-5 h-5 rounded-full" />
          ),
        };
      case networks.ETHEREUM:
        return {
          name: 'Ethereum',
          logo: (
            <img
              src="/eth.png"
              alt="Ethereum"
              className="w-5 h-5 rounded-full"
            />
          ),
        };
      default:
        return {
          name: 'Unknown',
          logo: null,
        };
    }
  };

  const getCurrentWallets = () => {
    if (selectedNetwork === networks.SOLANA) {
      return walletBag.publicKeysSol.map((pubKey, index) => ({
        publicKey: pubKey.key,
        privateKey: walletBag.privateKeysSol[index]?.key || '',
        index: pubKey.index,
      }));
    } else {
      return walletBag.publicKeysEth.map((pubKey, index) => ({
        publicKey: pubKey.key,
        privateKey: walletBag.privateKeysEth[index]?.key || '',
        index: pubKey.index,
      }));
    }
  };

  const formatAddress = (address: string) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const handleShowPrivateKey = (walletIndex: number) => {
    // Close all other password prompts first
    setShowPrivateKeyPrompt({});
    setShowPrivateKeys({});
    setDecryptedPrivateKeys({});

    // Show only this wallet's password prompt
    setShowPrivateKeyPrompt({
      [`${selectedNetwork}-${walletIndex}`]: true,
    });
    setPrivateKeyPassword('');
    setPrivateKeyPasswordError('');
  };

  const handleVerifyPrivateKeyPassword = async (walletIndex: number) => {
    if (!privateKeyPassword.trim()) {
      setPrivateKeyPasswordError('Please enter your password');
      return;
    }

    try {
      // First verify the password
      const isPasswordValid = verifyWalletPassword(
        walletBag,
        privateKeyPassword
      );

      if (isPasswordValid) {
        // If password is valid, decrypt the wallet data to get the private key
        const decryptedData = decryptWalletData(walletBag, privateKeyPassword);

        if (decryptedData) {
          // Get the decrypted private key for this wallet
          const walletKey = `${selectedNetwork}-${walletIndex}`;
          let decryptedPrivateKey = '';

          // Find the wallet by index, not array position
          if (selectedNetwork === networks.SOLANA) {
            const wallet = decryptedData.privateKeysSol.find(
              (w: { index: number }) => w.index === walletIndex
            );
            if (wallet) {
              decryptedPrivateKey = wallet.key;
            }
          } else if (selectedNetwork === networks.ETHEREUM) {
            const wallet = decryptedData.privateKeysEth.find(
              (w: { index: number }) => w.index === walletIndex
            );
            if (wallet) {
              decryptedPrivateKey = wallet.key;
            }
          }

          if (decryptedPrivateKey) {
            // Store the decrypted private key
            setDecryptedPrivateKeys(prev => ({
              ...prev,
              [walletKey]: decryptedPrivateKey,
            }));

            setShowPrivateKeys(prev => ({
              ...prev,
              [walletKey]: true,
            }));
            setShowPrivateKeyPrompt(prev => ({
              ...prev,
              [walletKey]: false,
            }));
            setPrivateKeyPassword('');
            setPrivateKeyPasswordError('');
          } else {
            setPrivateKeyPasswordError('Private key not found for this wallet');
          }
        } else {
          setPrivateKeyPasswordError('Failed to decrypt wallet data');
        }
      } else {
        setPrivateKeyPasswordError('Invalid password');
      }
    } catch (error) {
      setPrivateKeyPasswordError('Invalid password');
    }
  };

  const handleAddNewWallet = async () => {
    if (!password.trim()) {
      setPasswordError('Please enter your password');
      return;
    }

    try {
      // First verify the password
      const isPasswordValid = verifyWalletPassword(walletBag, password);
      if (!isPasswordValid) {
        setPasswordError('Invalid password');
        return;
      }

      // If password is valid, decrypt the wallet data
      const decryptedData = decryptWalletData(walletBag, password);
      if (!decryptedData) {
        setPasswordError('Failed to decrypt wallet data');
        return;
      }

      setIsAddingWallet(true);

      // Get the next available index
      const currentWallets = getCurrentWallets();
      const nextIndex = currentWallets.length;

      // Generate new key pair
      const newKeyPair = generateKeyPair(
        decryptedData.mnemonic,
        nextIndex,
        selectedNetwork
      );

      // Update wallet bag
      const updatedWalletBag = { ...walletBag };

      if (selectedNetwork === networks.SOLANA) {
        updatedWalletBag.publicKeysSol.push({
          key: newKeyPair?.publicKey || '',
          index: nextIndex,
        });
        updatedWalletBag.privateKeysSol.push({
          key: newKeyPair?.privateKey || '',
          index: nextIndex,
        });
      } else {
        updatedWalletBag.publicKeysEth.push({
          key: newKeyPair?.publicKey || '',
          index: nextIndex,
        });
        updatedWalletBag.privateKeysEth.push({
          key: newKeyPair?.privateKey || '',
          index: nextIndex,
        });
      }

      // Save updated wallet bag
      await chrome.storage.local.set({ walletBag: updatedWalletBag });

      // Update parent component
      onWalletUpdate(updatedWalletBag);

      // Close add wallet dialog
      setShowAddWallet(false);
      setPassword('');
      setPasswordError('');

      setIsAddingWallet(false);
    } catch (error) {
      setPasswordError('Failed to add new wallet');
      setIsAddingWallet(false);
    }
  };

  const handleClose = () => {
    setShowPrivateKeys({});
    setShowPrivateKeyPrompt({});
    setDecryptedPrivateKeys({});
    setPassword('');
    setPasswordError('');
    setPrivateKeyPassword('');
    setPrivateKeyPasswordError('');
    setShowAddWallet(false);
    setShowNetworkDropdown(false);
    onClose();
  };

  const currentWallets = getCurrentWallets();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-xl p-6 max-w-lg w-full mx-4 border border-gray-800 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Settings</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <IoClose className="w-6 h-6" />
          </button>
        </div>

        {/* Network Selector */}
        <div className="relative mb-6">
          <button
            onClick={() => setShowNetworkDropdown(!showNetworkDropdown)}
            className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 flex items-center justify-between hover:border-wallet-bag-teal transition-colors"
          >
            <div className="flex items-center space-x-3">
              {getNetworkInfo(selectedNetwork).logo}
              <span className="text-white font-medium">
                {getNetworkInfo(selectedNetwork).name}
              </span>
            </div>
            <IoChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform ${
                showNetworkDropdown ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {showNetworkDropdown && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-10">
              <button
                onClick={() => {
                  setSelectedNetwork(networks.SOLANA);
                  setShowNetworkDropdown(false);
                  setShowPrivateKeys({});
                  setShowPrivateKeyPrompt({});
                  setDecryptedPrivateKeys({});
                }}
                className={`w-full p-3 flex items-center space-x-3 hover:bg-gray-700 transition-colors rounded-t-lg ${
                  selectedNetwork === networks.SOLANA
                    ? 'bg-wallet-bag-teal/10'
                    : ''
                }`}
              >
                <img
                  src="/sol.png"
                  alt="Solana"
                  className="w-5 h-5 rounded-full"
                />
                <span className="text-white font-medium">Solana</span>
                {selectedNetwork === networks.SOLANA && (
                  <IoCheckmark className="w-4 h-4 text-wallet-bag-teal ml-auto" />
                )}
              </button>

              <button
                onClick={() => {
                  setSelectedNetwork(networks.ETHEREUM);
                  setShowNetworkDropdown(false);
                  setShowPrivateKeys({});
                  setShowPrivateKeyPrompt({});
                  setDecryptedPrivateKeys({});
                }}
                className={`w-full p-3 flex items-center space-x-3 hover:bg-gray-700 transition-colors rounded-b-lg ${
                  selectedNetwork === networks.ETHEREUM
                    ? 'bg-wallet-bag-teal/10'
                    : ''
                }`}
              >
                <img
                  src="/eth.png"
                  alt="Ethereum"
                  className="w-5 h-5 rounded-full"
                />
                <span className="text-white font-medium">Ethereum</span>
                {selectedNetwork === networks.ETHEREUM && (
                  <IoCheckmark className="w-4 h-4 text-wallet-bag-teal ml-auto" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Wallets Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-semibold">
              {getNetworkInfo(selectedNetwork).name} Wallets
            </h3>
            <button
              onClick={() => setShowAddWallet(true)}
              className="flex items-center space-x-2 text-wallet-bag-teal hover:text-wallet-bag-teal-light transition-colors text-sm"
            >
              <IoAdd className="w-4 h-4" />
              <span>Add New</span>
            </button>
          </div>

          <div className="space-y-3">
            {currentWallets.map(wallet => (
              <div
                key={wallet.index}
                className="bg-gray-800 rounded-lg p-3 border border-gray-700"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    {getNetworkInfo(selectedNetwork).logo}
                    <div>
                      <div className="text-white font-medium">
                        Wallet {wallet.index + 1}
                      </div>
                      <div className="text-gray-400 text-xs font-mono">
                        {formatAddress(wallet.publicKey)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(wallet.publicKey);
                      }}
                      className="text-gray-400 hover:text-white transition-colors"
                      title="Copy Public Key"
                    >
                      <IoCopyOutline className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        // If password prompt is already open for this wallet, close it
                        if (
                          showPrivateKeyPrompt[
                            `${selectedNetwork}-${wallet.index}`
                          ]
                        ) {
                          setShowPrivateKeyPrompt(prev => ({
                            ...prev,
                            [`${selectedNetwork}-${wallet.index}`]: false,
                          }));
                          setPrivateKeyPassword('');
                          setPrivateKeyPasswordError('');
                        } else {
                          handleShowPrivateKey(wallet.index);
                        }
                      }}
                      className={`text-gray-400 hover:text-white transition-colors ${
                        showPrivateKeyPrompt[
                          `${selectedNetwork}-${wallet.index}`
                        ]
                          ? 'text-wallet-bag-teal'
                          : ''
                      }`}
                      title={
                        showPrivateKeyPrompt[
                          `${selectedNetwork}-${wallet.index}`
                        ]
                          ? 'Cancel'
                          : 'Show Private Key'
                      }
                    >
                      <IoEllipsisVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Password Prompt for Private Key */}
                {showPrivateKeyPrompt[`${selectedNetwork}-${wallet.index}`] && (
                  <div className="mt-3 pt-3 border-t border-gray-700">
                    <div className="space-y-3">
                      <p className="text-gray-400 text-xs">
                        Enter password to view private key
                      </p>
                      <input
                        type="password"
                        value={privateKeyPassword}
                        onChange={e => setPrivateKeyPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-wallet-bag-teal text-sm"
                        onKeyPress={e => {
                          if (e.key === 'Enter') {
                            handleVerifyPrivateKeyPassword(wallet.index);
                          }
                        }}
                      />
                      {privateKeyPasswordError && (
                        <p className="text-red-400 text-xs">
                          {privateKeyPasswordError}
                        </p>
                      )}
                      <div className="flex space-x-2">
                        <button
                          onClick={() => {
                            setShowPrivateKeyPrompt(prev => ({
                              ...prev,
                              [`${selectedNetwork}-${wallet.index}`]: false,
                            }));
                            setPrivateKeyPassword('');
                            setPrivateKeyPasswordError('');
                          }}
                          className="flex-1 bg-gray-600 hover:bg-gray-500 text-white font-bold py-1.5 px-3 rounded text-xs transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() =>
                            handleVerifyPrivateKeyPassword(wallet.index)
                          }
                          className="flex-1 bg-wallet-bag-teal hover:bg-wallet-bag-teal-dark text-black font-bold py-1.5 px-3 rounded text-xs transition-colors"
                        >
                          Show
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Private Key Display */}
                {showPrivateKeys[`${selectedNetwork}-${wallet.index}`] && (
                  <div className="mt-3 pt-3 border-t border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400 text-xs">Private Key</span>
                      <button
                        onClick={() => {
                          setShowPrivateKeys(prev => ({
                            ...prev,
                            [`${selectedNetwork}-${wallet.index}`]: false,
                          }));
                        }}
                        className="text-gray-400 hover:text-white transition-colors"
                        title="Hide Private Key"
                      >
                        <IoEyeOff className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="bg-gray-700 rounded p-2">
                      <p className="text-gray-300 text-xs font-mono break-all">
                        {decryptedPrivateKeys[
                          `${selectedNetwork}-${wallet.index}`
                        ] || 'Loading...'}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        const privateKey =
                          decryptedPrivateKeys[
                            `${selectedNetwork}-${wallet.index}`
                          ];
                        if (privateKey) {
                          navigator.clipboard.writeText(privateKey);
                        }
                      }}
                      className="mt-2 text-wallet-bag-teal hover:text-wallet-bag-teal-light text-xs transition-colors"
                    >
                      Copy Private Key
                    </button>
                  </div>
                )}
              </div>
            ))}

            {currentWallets.length === 0 && (
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <p className="text-gray-400 text-sm mb-3">No wallets found</p>
                <button
                  onClick={() => setShowAddWallet(true)}
                  className="bg-wallet-bag-teal hover:bg-wallet-bag-teal-dark text-black font-bold py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  Create First Wallet
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Add New Wallet Dialog */}
        {showAddWallet && (
          <div className="bg-gray-800 rounded-lg p-4 mb-6">
            <h4 className="text-white font-semibold mb-3">
              Add New {getNetworkInfo(selectedNetwork).name} Wallet
            </h4>
            <div className="space-y-3">
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password to confirm"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-wallet-bag-teal text-sm"
              />
              {passwordError && (
                <p className="text-red-400 text-xs">{passwordError}</p>
              )}
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowAddWallet(false);
                    setPassword('');
                    setPasswordError('');
                  }}
                  className="flex-1 bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddNewWallet}
                  disabled={isAddingWallet}
                  className="flex-1 bg-wallet-bag-teal hover:bg-wallet-bag-teal-dark text-black font-bold py-2 px-4 rounded-lg transition-colors text-sm disabled:opacity-50"
                >
                  {isAddingWallet ? 'Adding...' : 'Add Wallet'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsModal;
