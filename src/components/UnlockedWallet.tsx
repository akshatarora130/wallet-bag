import { useState, useEffect } from 'react';
import { WalletBag } from '@/types/walletBag';
import { networks } from '@/types/networks';
import SettingsModal from './SettingsModal';
import getBalance from '@/api/getBalance';
import {
  IoSettingsOutline,
  IoClose,
  IoChevronDown,
  IoCheckmark,
  IoCopyOutline,
  IoArrowUp,
  IoAdd,
} from 'react-icons/io5';

interface UnlockedWalletProps {
  walletBag: WalletBag;
  onLock: () => void;
  onSendTransaction: () => void;
  onReceive: () => void;
  onWalletUpdate: (updatedWalletBag: WalletBag) => void;
}

const UnlockedWallet = ({
  walletBag,
  onLock,
  onSendTransaction,
  onReceive,
  onWalletUpdate,
}: UnlockedWalletProps) => {
  const [selectedNetwork, setSelectedNetwork] = useState<networks>(
    networks.SOLANA
  );
  const [showNetworkDropdown, setShowNetworkDropdown] = useState(false);
  const [selectedWalletIndex, setSelectedWalletIndex] = useState(0);
  const [showWalletDropdown, setShowWalletDropdown] = useState(false);
  const [balance, setBalance] = useState('0.000000');
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const formatAddress = (address: string) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const getCurrentWallets = () => {
    if (selectedNetwork === networks.SOLANA) {
      return walletBag.publicKeysSol.map(pubKey => ({
        publicKey: pubKey.key,
        index: pubKey.index,
      }));
    } else {
      return walletBag.publicKeysEth.map(pubKey => ({
        publicKey: pubKey.key,
        index: pubKey.index,
      }));
    }
  };
  const getCurrentAddress = () => {
    const wallets = getCurrentWallets();
    if (wallets.length > 0 && wallets[selectedWalletIndex]) {
      return wallets[selectedWalletIndex].publicKey;
    }
    return '';
  };

  const fetchBalance = async () => {
    const address = getCurrentAddress();
    if (!address) return;

    setBalanceLoading(true);
    try {
      const balance = await getBalance(address, selectedNetwork);

      const formattedBalance = balance.toFixed(6);
      setBalance(formattedBalance);
    } catch (error) {
      setBalance('0.000000');
    } finally {
      setBalanceLoading(false);
    }
  };

  // Fetch balance when network or wallet changes
  useEffect(() => {
    fetchBalance();
  }, [selectedNetwork, selectedWalletIndex, walletBag]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (showNetworkDropdown || showWalletDropdown) {
        setShowNetworkDropdown(false);
        setShowWalletDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNetworkDropdown, showWalletDropdown]);

  const getNetworkInfo = () => {
    switch (selectedNetwork) {
      case networks.SOLANA:
        return {
          name: 'Solana',
          symbol: 'SOL',
          logo: (
            <img src="/sol.png" alt="Solana" className="w-6 h-6 rounded-full" />
          ),
          balance: '0.000 SOL',
        };
      case networks.ETHEREUM:
        return {
          name: 'Ethereum',
          symbol: 'ETH',
          logo: (
            <img
              src="/eth.png"
              alt="Ethereum"
              className="w-6 h-6 rounded-full"
            />
          ),
          balance: '0.000 ETH',
        };
      default:
        return {
          name: 'Unknown',
          symbol: '',
          logo: null,
          balance: '0.000',
        };
    }
  };

  return (
    <div className="bg-gray-900 rounded-xl p-6 text-center max-w-md w-full border border-gray-800">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <img
            src="/wallet-bag.png"
            alt="Wallet Bag Logo"
            className="w-8 h-8"
          />
          <h1 className="text-lg font-bold text-white">Wallet Bag</h1>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowSettings(true)}
            className="text-gray-400 hover:text-white transition-colors"
            title="Settings"
          >
            <IoSettingsOutline className="w-5 h-5" />
          </button>
          <button
            onClick={onLock}
            className="text-gray-400 hover:text-white transition-colors"
            title="Lock Wallet"
          >
            <IoClose className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Network Selector */}
      <div className="relative mb-6">
        <div className="bg-gray-800 border border-gray-600 rounded-lg p-3 hover:border-wallet-bag-teal transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              {getNetworkInfo().logo}
              <div className="flex items-center space-x-2 min-w-0">
                <span className="text-white font-medium">
                  {getNetworkInfo().name}
                </span>
                {getCurrentAddress() && (
                  <>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-400 text-xs font-mono">
                      {formatAddress(getCurrentAddress())}
                    </span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(getCurrentAddress());
                      }}
                      className="text-gray-400 hover:text-white transition-colors ml-1"
                      title="Copy Address"
                    >
                      <IoCopyOutline className="w-3 h-3" />
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowWalletDropdown(!showWalletDropdown)}
                className="text-gray-400 hover:text-white transition-colors"
                title="Select Wallet"
              >
                <IoChevronDown
                  className={`w-4 h-4 transition-transform ${showWalletDropdown ? 'rotate-180' : ''}`}
                />
              </button>
              <button
                onClick={() => setShowNetworkDropdown(!showNetworkDropdown)}
                className="text-gray-400 hover:text-white transition-colors"
                title="Select Network"
              >
                <IoChevronDown
                  className={`w-4 h-4 transition-transform ${showNetworkDropdown ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Wallet Dropdown Menu */}
        {showWalletDropdown && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-20">
            {getCurrentWallets().map((wallet, index) => (
              <button
                key={wallet.index}
                onClick={() => {
                  setSelectedWalletIndex(index);
                  setShowWalletDropdown(false);
                }}
                className={`w-full p-3 flex items-center space-x-3 hover:bg-gray-700 transition-colors ${
                  index === 0 ? 'rounded-t-lg' : ''
                } ${
                  index === getCurrentWallets().length - 1 ? 'rounded-b-lg' : ''
                } ${
                  selectedWalletIndex === index ? 'bg-wallet-bag-teal/10' : ''
                }`}
              >
                <div className="flex items-center space-x-3 flex-1">
                  <span className="text-white font-medium">
                    Wallet {wallet.index + 1}
                  </span>
                  <span className="text-gray-400 text-xs font-mono">
                    {formatAddress(wallet.publicKey)}
                  </span>
                </div>
                {selectedWalletIndex === index && (
                  <IoCheckmark className="w-4 h-4 text-wallet-bag-teal" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Network Dropdown Menu */}
        {showNetworkDropdown && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-10">
            {/* Solana Option */}
            <button
              onClick={() => {
                setSelectedNetwork(networks.SOLANA);
                setSelectedWalletIndex(0);
                setShowNetworkDropdown(false);
                setShowWalletDropdown(false);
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
                className="w-6 h-6 rounded-full"
              />
              <span className="text-white font-medium">Solana</span>
              {selectedNetwork === networks.SOLANA && (
                <IoCheckmark className="w-4 h-4 text-wallet-bag-teal ml-auto" />
              )}
            </button>

            {/* Ethereum Option */}
            <button
              onClick={() => {
                setSelectedNetwork(networks.ETHEREUM);
                setSelectedWalletIndex(0);
                setShowNetworkDropdown(false);
                setShowWalletDropdown(false);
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
                className="w-6 h-6 rounded-full"
              />
              <span className="text-white font-medium">Ethereum</span>
              {selectedNetwork === networks.ETHEREUM && (
                <IoCheckmark className="w-4 h-4 text-wallet-bag-teal ml-auto" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Balance Section */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-1">
          <p className="text-gray-400 text-sm">
            {getNetworkInfo().name} Balance
          </p>
          <button
            onClick={fetchBalance}
            disabled={balanceLoading}
            className="text-gray-400 hover:text-white transition-colors"
            title="Refresh Balance"
          >
            <svg
              className={`w-4 h-4 ${balanceLoading ? 'animate-spin' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>
        </div>
        <div className="text-2xl font-bold text-white mb-2">
          {balanceLoading
            ? 'Loading...'
            : `${balance} ${getNetworkInfo().symbol}`}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          onClick={onSendTransaction}
          className="bg-wallet-bag-teal hover:bg-wallet-bag-teal-dark text-black font-bold py-3 px-4 rounded-lg transition-colors text-sm"
        >
          <div className="flex flex-col items-center">
            <IoArrowUp className="w-5 h-5 mb-1" />
            Send
          </div>
        </button>
        <button
          onClick={onReceive}
          className="border-2 border-wallet-bag-teal text-wallet-bag-teal hover:bg-wallet-bag-teal hover:text-black font-bold py-3 px-4 rounded-lg transition-all text-sm"
        >
          <div className="flex flex-col items-center">
            <IoAdd className="w-5 h-5 mb-1" />
            Receive
          </div>
        </button>
      </div>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        walletBag={walletBag}
        onWalletUpdate={updatedWalletBag => {
          onWalletUpdate(updatedWalletBag);
          // Reset wallet selection if current wallet no longer exists
          const currentWallets = getCurrentWallets();
          if (selectedWalletIndex >= currentWallets.length) {
            setSelectedWalletIndex(0);
          }
        }}
      />
    </div>
  );
};

export default UnlockedWallet;
