import { networks } from '@/types/networks';
import { saveWalletData } from '@/utils/saveData';
import { useState } from 'react';

interface stepFourProps {
  setStep: (step: number) => void;
  network: networks[];
  password: string;
  mnemonic: string;
  setNetwork: (network: networks[]) => void;
}

const StepFour = ({
  setStep,
  network,
  setNetwork,
  password,
  mnemonic,
}: stepFourProps) => {
  const [selectedNetworks, setSelectedNetworks] = useState<networks[]>(network);

  const handleNetworkToggle = (networkType: networks) => {
    const newNetworks = selectedNetworks.includes(networkType)
      ? selectedNetworks.filter(n => n !== networkType)
      : [...selectedNetworks, networkType];

    setSelectedNetworks(newNetworks);
    setNetwork(newNetworks);
  };

  const handleBack = () => {
    setStep(3);
  };

  const handleContinue = () => {
    saveWalletData(password, mnemonic, network);
    setStep(5);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl p-8 max-w-md w-full border border-gray-800">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="flex items-center text-wallet-bag-teal hover:text-wallet-bag-teal-light mb-6 transition-colors"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </button>

        {/* Logo */}
        <div className="text-center mb-6">
          <img
            src="/wallet-bag.png"
            alt="Wallet Bag Logo"
            className="w-16 h-16 mx-auto mb-4"
          />
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Select Networks
          </h1>
          <p className="text-gray-300">
            Choose the blockchain networks you want to use
          </p>
        </div>

        {/* Network Selection */}
        <div className="space-y-4 mb-8">
          {/* Ethereum */}
          <div
            className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 transform hover:scale-[1.02] ${
              selectedNetworks.includes(networks.ETHEREUM)
                ? 'border-wallet-bag-teal bg-wallet-bag-teal/10 shadow-lg shadow-wallet-bag-teal/20'
                : 'border-gray-600 bg-gray-800 hover:border-wallet-bag-teal/50 hover:bg-gray-750'
            }`}
            onClick={() => handleNetworkToggle(networks.ETHEREUM)}
          >
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img
                  src="/eth.png"
                  alt="Ethereum"
                  className="w-12 h-12 rounded-full"
                />
                {selectedNetworks.includes(networks.ETHEREUM) && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-wallet-bag-teal rounded-full flex items-center justify-center">
                    <svg
                      className="w-2.5 h-2.5 text-black"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h3
                  className={`font-semibold text-lg transition-colors ${
                    selectedNetworks.includes(networks.ETHEREUM)
                      ? 'text-wallet-bag-teal'
                      : 'text-white'
                  }`}
                >
                  Ethereum
                </h3>
                <p className="text-gray-400 text-sm">
                  Smart contracts and DeFi ecosystem
                </p>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedNetworks.includes(networks.ETHEREUM)
                    ? 'border-wallet-bag-teal bg-wallet-bag-teal scale-110'
                    : 'border-gray-400 hover:border-wallet-bag-teal'
                }`}
              >
                {selectedNetworks.includes(networks.ETHEREUM) && (
                  <svg
                    className="w-4 h-4 text-black"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
            </div>
          </div>

          {/* Solana */}
          <div
            className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 transform hover:scale-[1.02] ${
              selectedNetworks.includes(networks.SOLANA)
                ? 'border-wallet-bag-teal bg-wallet-bag-teal/10 shadow-lg shadow-wallet-bag-teal/20'
                : 'border-gray-600 bg-gray-800 hover:border-wallet-bag-teal/50 hover:bg-gray-750'
            }`}
            onClick={() => handleNetworkToggle(networks.SOLANA)}
          >
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img
                  src="/sol.png"
                  alt="Solana"
                  className="w-12 h-12 rounded-full"
                />
                {selectedNetworks.includes(networks.SOLANA) && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-wallet-bag-teal rounded-full flex items-center justify-center">
                    <svg
                      className="w-2.5 h-2.5 text-black"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h3
                  className={`font-semibold text-lg transition-colors ${
                    selectedNetworks.includes(networks.SOLANA)
                      ? 'text-wallet-bag-teal'
                      : 'text-white'
                  }`}
                >
                  Solana
                </h3>
                <p className="text-gray-400 text-sm">
                  High-speed blockchain with low fees
                </p>
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedNetworks.includes(networks.SOLANA)
                    ? 'border-wallet-bag-teal bg-wallet-bag-teal scale-110'
                    : 'border-gray-400 hover:border-wallet-bag-teal'
                }`}
              >
                {selectedNetworks.includes(networks.SOLANA) && (
                  <svg
                    className="w-4 h-4 text-black"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Validation Message */}
        {selectedNetworks.length === 0 && (
          <div className="bg-red-900/20 border border-red-700/50 rounded-lg p-3 mb-6">
            <div className="flex items-center space-x-2">
              <svg
                className="w-4 h-4 text-red-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-red-300 text-sm">
                Please select at least one network to continue
              </span>
            </div>
          </div>
        )}

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={selectedNetworks.length === 0}
          className={`w-full py-3 px-6 rounded-lg font-bold transition-colors ${
            selectedNetworks.length > 0
              ? 'bg-wallet-bag-teal hover:bg-wallet-bag-teal-dark text-black shadow-lg'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
        >
          Continue ({selectedNetworks.length} network
          {selectedNetworks.length !== 1 ? 's' : ''} selected)
        </button>

        {/* Step Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-wallet-bag-teal rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default StepFour;
