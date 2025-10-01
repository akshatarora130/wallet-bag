const StepFive = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl p-8 max-w-md w-full border border-gray-800 text-center">
        {/* Logo */}
        <div className="text-center mb-6">
          <img
            src="/wallet-bag.png"
            alt="Wallet Bag Logo"
            className="w-16 h-16 mx-auto mb-4"
          />
        </div>

        {/* Success Icon */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-wallet-bag-teal rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-10 h-10 text-black"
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
          <h1 className="text-3xl font-bold text-white mb-2">
            Wallet Created!
          </h1>
          <p className="text-gray-300">Your Wallet Bag is ready to use</p>
        </div>

        {/* Features List */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center space-x-3 text-left">
            <div className="w-2 h-2 bg-wallet-bag-teal rounded-full"></div>
            <span className="text-gray-300">Secure seed phrase backup</span>
          </div>
          <div className="flex items-center space-x-3 text-left">
            <div className="w-2 h-2 bg-wallet-bag-teal rounded-full"></div>
            <span className="text-gray-300">Multi-network support</span>
          </div>
          <div className="flex items-center space-x-3 text-left">
            <div className="w-2 h-2 bg-wallet-bag-teal rounded-full"></div>
            <span className="text-gray-300">Encrypted password protection</span>
          </div>
          <div className="flex items-center space-x-3 text-left">
            <div className="w-2 h-2 bg-wallet-bag-teal rounded-full"></div>
            <span className="text-gray-300">Ready for DeFi and NFTs</span>
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-900/20 border border-yellow-700/50 rounded-lg p-4 mb-8">
          <div className="flex items-start space-x-3">
            <svg
              className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <div className="text-left">
              <p className="text-yellow-300 font-semibold text-sm mb-1">
                Keep your seed phrase safe!
              </p>
              <p className="text-yellow-200 text-xs">
                Never share it with anyone. Store it in a secure location
                offline.
              </p>
            </div>
          </div>
        </div>

        {/* Step Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-wallet-bag-teal rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default StepFive;
