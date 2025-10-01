import generateSeedPhrase from '@/utils/generateSeedPhrase';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

interface stepTwoProps {
  setStep: (step: number) => void;
  isNewUser: boolean;
  setMnemonic: (mnemonic: string) => void;
  mnemonic: string;
}

const StepTwo = ({
  setStep,
  isNewUser,
  mnemonic,
  setMnemonic,
}: stepTwoProps) => {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [seedWords, setSeedWords] = useState<string[]>(Array(12).fill(''));

  const handleCreateNewWallet = () => {
    const mnemonic = generateSeedPhrase();
    setMnemonic(mnemonic);
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(mnemonic);
    toast.success('Seed phrase copied to clipboard!');
  };

  const handleBack = () => {
    setStep(1); // Go back to step one
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text');
    const words = pastedText.trim().split(/\s+/);

    // If it looks like a complete seed phrase, fill all inputs
    if (words.length >= 12) {
      const filledWords = [...words.slice(0, 12)];
      setSeedWords(filledWords);

      // Focus on the last filled input
      setTimeout(() => {
        const lastInput = document.getElementById(
          `seed-word-${filledWords.length - 1}`
        );
        lastInput?.focus();
      }, 10);
    } else {
      // If not enough words, just fill what we can
      const newSeedWords = [...seedWords];
      words.forEach((word, i) => {
        if (i < 12) {
          newSeedWords[i] = word;
        }
      });
      setSeedWords(newSeedWords);
    }
  };

  const handleSeedWordChange = (index: number, value: string) => {
    const newSeedWords = [...seedWords];

    // Check if user entered a full seed phrase (multiple words) in the first input
    if (index === 0 && value.includes(' ') && value.split(' ').length > 1) {
      const words = value.trim().split(/\s+/);

      // If it looks like a complete seed phrase (12 words), fill all inputs
      if (words.length >= 12) {
        const filledWords = [...words.slice(0, 12)];
        setSeedWords(filledWords);

        // Focus on the last filled input
        setTimeout(() => {
          const lastInput = document.getElementById(
            `seed-word-${filledWords.length - 1}`
          );
          lastInput?.focus();
        }, 10);
        return;
      }
    }

    newSeedWords[index] = value;
    setSeedWords(newSeedWords);
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === ' ') {
      e.preventDefault();
      const nextIndex = index + 1;
      if (nextIndex < 12) {
        setTimeout(() => {
          const nextInput = document.getElementById(`seed-word-${nextIndex}`);
          nextInput?.focus();
        }, 10);
      }
    } else if (e.key === 'Backspace' && seedWords[index] === '' && index > 0) {
      const prevInput = document.getElementById(`seed-word-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleConfirmAndContinue = () => {
    if (isNewUser && isConfirmed) {
      setStep(3); // Move to next step (password setup)
    } else if (!isNewUser) {
      // Join the seed words and save to mnemonic
      const phrase = seedWords.join(' ').trim();

      if (phrase && seedWords.filter(word => word.trim()).length === 12) {
        setMnemonic(phrase);
        setStep(3); // Move to next step
      }
    }
  };

  useEffect(() => {
    if (isNewUser && !mnemonic) {
      handleCreateNewWallet();
    }

    // When mnemonic is generated, populate the seed words array
    if (mnemonic && mnemonic.split(' ').length === 12) {
      setSeedWords(mnemonic.split(' '));
    }
  }, [isNewUser, mnemonic]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl p-8 max-w-lg w-full border border-gray-800">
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
        {isNewUser ? (
          // Create New Wallet - Show Seed Phrase in Individual Boxes
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">
                Secret Recovery Phrase
              </h1>
              <p className="text-gray-300 mb-4">
                Save these words in a safe place.
              </p>
            </div>

            {/* Seed Phrase Individual Boxes */}
            <div className="mb-6">
              <div className="grid grid-cols-3 gap-3 mb-4">
                {seedWords.map((word, index) => (
                  <div key={index} className="relative">
                    <span className="absolute -top-2 left-2 text-xs text-gray-400 bg-gray-900 px-1">
                      {index + 1}
                    </span>
                    <input
                      id={`seed-word-${index}`}
                      type="text"
                      value={word}
                      readOnly
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-wallet-bag-teal focus:border-transparent transition-all"
                      onClick={handleCopyToClipboard}
                    />
                  </div>
                ))}
              </div>
              <p className="text-gray-400 text-xs text-center">
                Click on any word to copy the entire phrase
              </p>
            </div>

            {/* Confirmation Checkbox */}
            <div className="flex items-center mb-6">
              <input
                type="checkbox"
                id="confirmSave"
                checked={isConfirmed}
                onChange={e => setIsConfirmed(e.target.checked)}
                className="w-4 h-4 text-wallet-bag-teal bg-gray-800 border-gray-600 rounded focus:ring-wallet-bag-teal"
              />
              <label htmlFor="confirmSave" className="ml-3 text-white">
                I saved my secret recovery phrase
              </label>
            </div>

            {/* Continue Button */}
            <button
              onClick={handleConfirmAndContinue}
              disabled={!isConfirmed}
              className={`w-full py-3 px-6 rounded-lg font-bold transition-colors ${
                isConfirmed
                  ? 'bg-wallet-bag-teal hover:bg-wallet-bag-teal-dark text-black shadow-lg'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              Continue
            </button>
          </>
        ) : (
          // Import Existing Wallet
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">
                Import Wallet
              </h1>
              <p className="text-gray-300">
                Enter your 12 word recovery phrase
              </p>
            </div>
            {/* Individual Input Boxes */}
            <div className="mb-6">
              <div className="grid grid-cols-3 gap-3 mb-4">
                {seedWords.map((word, index) => (
                  <div key={index} className="relative">
                    <span className="absolute -top-2 left-2 text-xs text-gray-400 bg-gray-900 px-1">
                      {index + 1}
                    </span>
                    <input
                      id={`seed-word-${index}`}
                      type="text"
                      value={word}
                      onChange={e =>
                        handleSeedWordChange(index, e.target.value)
                      }
                      onKeyDown={e => handleKeyDown(index, e)}
                      onPaste={index === 0 ? handlePaste : undefined}
                      placeholder={`Word ${index + 1}`}
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-wallet-bag-teal focus:border-transparent transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={handleConfirmAndContinue}
              disabled={seedWords.filter(word => word.trim()).length !== 12}
              className={`w-full py-3 px-6 rounded-lg font-bold transition-colors ${
                seedWords.filter(word => word.trim()).length === 12
                  ? 'bg-wallet-bag-teal hover:bg-wallet-bag-teal-dark text-black shadow-lg'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              Import Wallet ({seedWords.filter(word => word.trim()).length}/12
              words)
            </button>
          </>
        )}

        {/* Step Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-wallet-bag-teal rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default StepTwo;
