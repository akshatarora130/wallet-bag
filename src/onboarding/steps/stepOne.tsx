interface stepOneProps {
  setStep: (step: number) => void;
  setIsNewUser: (isNewUser: boolean) => void;
}

const StepOne = ({ setStep, setIsNewUser }: stepOneProps) => {
  const handleCreateNewWallet = () => {
    setIsNewUser(true);
    setStep(2);
  };

  const handleImportWallet = () => {
    setIsNewUser(false);
    setStep(2);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl p-8 text-center max-w-md w-full border border-gray-800">
        {/* Back Button - Only show if not on first step */}
        <div className="flex justify-start mb-6">
          <button
            onClick={() => window.close()}
            className="flex items-center text-wallet-bag-teal hover:text-wallet-bag-teal-light transition-colors"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            Close
          </button>
        </div>

        {/* Logo */}
        <div className="mb-8">
          <img
            src="/wallet-bag.png"
            alt="Wallet Bag Logo"
            className="w-20 h-20 mx-auto mb-4"
          />
        </div>

        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome to Wallet Bag
        </h1>
        <p className="text-gray-300 mb-8">
          Choose how you'd like to set up your wallet
        </p>

        <div className="space-y-4">
          <button
            className="bg-wallet-bag-teal hover:bg-wallet-bag-teal-dark text-black font-bold py-3 px-6 rounded-lg w-full transition-colors shadow-lg"
            onClick={() => handleCreateNewWallet()}
          >
            Create New Wallet
          </button>
          <button
            className="border-2 border-wallet-bag-teal text-wallet-bag-teal hover:bg-wallet-bag-teal hover:text-black font-bold py-3 px-6 rounded-lg w-full transition-all"
            onClick={() => handleImportWallet()}
          >
            Import Existing Wallet
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-700">
          <p className="text-sm text-gray-400">
            Your keys, your crypto. We never have access to your funds.
          </p>
        </div>

        {/* Step Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          <div className="w-2 h-2 bg-wallet-bag-teal rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default StepOne;
