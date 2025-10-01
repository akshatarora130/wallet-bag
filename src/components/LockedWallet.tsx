interface LockedWalletProps {
  password: string;
  setPassword: (password: string) => void;
  error: string;
  isUnlocked: boolean;
  onUnlock: () => void;
}

const LockedWallet = ({
  password,
  setPassword,
  error,
  isUnlocked,
  onUnlock,
}: LockedWalletProps) => {
  return (
    <div className="bg-gray-900 rounded-xl p-8 text-center max-w-md w-full border border-gray-800">
      {/* Logo */}
      <div className="mb-6">
        <img
          src="/wallet-bag.png"
          alt="Wallet Bag Logo"
          className="w-16 h-16 mx-auto mb-3"
        />
        <h1 className="text-2xl font-bold text-white mb-1">Wallet Bag</h1>
        <p className="text-gray-400 text-sm">Enter your password to unlock</p>
      </div>

      {/* Password Input */}
      <div className="mb-4">
        <div className="relative">
          <input
            onChange={e => setPassword(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && onUnlock()}
            type="password"
            placeholder="Enter your password"
            className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 pr-10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-wallet-bag-teal focus:border-transparent transition-all text-sm"
            value={password}
          />
          <svg
            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-900/20 border border-red-700/50 rounded-lg p-2 mb-3">
          <div className="flex items-center space-x-2">
            <svg
              className="w-3 h-3 text-red-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-red-300 text-xs">{error}</span>
          </div>
        </div>
      )}

      {/* Success Message */}
      {isUnlocked && (
        <div className="bg-green-900/20 border border-green-700/50 rounded-lg p-2 mb-3">
          <div className="flex items-center space-x-2">
            <svg
              className="w-3 h-3 text-green-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-green-300 text-xs">Wallet unlocked!</span>
          </div>
        </div>
      )}

      {/* Unlock Button */}
      <button
        onClick={onUnlock}
        disabled={!password.trim()}
        className={`w-full py-2.5 px-4 rounded-lg font-bold transition-colors text-sm ${
          password.trim()
            ? 'bg-wallet-bag-teal hover:bg-wallet-bag-teal-dark text-black shadow-lg'
            : 'bg-gray-700 text-gray-500 cursor-not-allowed'
        }`}
      >
        Unlock Wallet
      </button>

      {/* Security Notice */}
      <div className="mt-3">
        <p className="text-xs text-gray-500">
          Your keys, your crypto. We never have access.
        </p>
      </div>
    </div>
  );
};

export default LockedWallet;
