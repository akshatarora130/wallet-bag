import { useState } from 'react';
import { IoMdEye, IoMdEyeOff } from 'react-icons/io';

interface stepThreeProps {
  setStep: (step: number) => void;
  password: string;
  setPassword: (password: string) => void;
}

const StepThree = ({ setStep, password, setPassword }: stepThreeProps) => {
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setIsConfirmed(value === confirmPassword && value.length > 0);
  };

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value);
    setIsConfirmed(password === value && value.length > 0);
  };

  const handleContinue = () => {
    if (password === confirmPassword && password.length > 0) {
      setStep(4);
    }
  };

  const handleBack = () => {
    setStep(2);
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
            Set Your Password
          </h1>
          <p className="text-gray-300">
            Create a strong password to secure your wallet
          </p>
        </div>

        {/* Password Input */}
        <div className="mb-4">
          <label className="block text-white font-semibold mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={e => handlePasswordChange(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-wallet-bag-teal focus:border-transparent transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-wallet-bag-teal transition-colors"
            >
              {showPassword ? (
                <IoMdEyeOff className="w-5 h-5" />
              ) : (
                <IoMdEye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Confirm Password Input */}
        <div className="mb-6">
          <label className="block text-white font-semibold mb-2">
            Confirm Password
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={e => handleConfirmPasswordChange(e.target.value)}
              placeholder="Confirm your password"
              className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-wallet-bag-teal focus:border-transparent transition-all"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-wallet-bag-teal transition-colors"
            >
              {showConfirmPassword ? (
                <IoMdEyeOff className="w-5 h-5" />
              ) : (
                <IoMdEye className="w-5 h-5" />
              )}
            </button>
          </div>
          {confirmPassword && password !== confirmPassword && (
            <p className="text-red-400 text-xs mt-1">Passwords do not match</p>
          )}
          {confirmPassword &&
            password === confirmPassword &&
            password.length > 0 && (
              <p className="text-green-400 text-xs mt-1">Passwords match</p>
            )}
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={!isConfirmed}
          className={`w-full py-3 px-6 rounded-lg font-bold transition-colors ${
            isConfirmed
              ? 'bg-wallet-bag-teal hover:bg-wallet-bag-teal-dark text-black shadow-lg'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
        >
          Continue
        </button>

        {/* Step Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-wallet-bag-teal rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default StepThree;
