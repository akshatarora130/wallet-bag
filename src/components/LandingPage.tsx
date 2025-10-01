import { useState, useEffect } from 'react';
import Loader from './loader';
import LockedWallet from './LockedWallet';
import UnlockedWallet from './UnlockedWallet';
import { WalletBag } from '@/types/walletBag';
import { walletExists } from '@/utils/loadWalletData';
import { verifyWalletPassword } from '@/utils/encryption';

export default function LandingPage() {
  const [walletBag, setWalletBag] = useState<WalletBag | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);

  const redirectToOnboarding = () => {
    const onboardingUrl = 'src/onboarding/index.html';

    chrome.tabs.create(
      {
        url: onboardingUrl,
      },
      _tab => {
        if (chrome.runtime.lastError) {
          console.error('Error creating tab:', chrome.runtime.lastError);
        } else {
          console.log('Tab created successfully:');
        }
      }
    );
  };

  const handleUnlockWallet = () => {
    if (!walletBag) return;

    const verify = verifyWalletPassword(walletBag, password);
    if (verify) {
      setError('');
      setIsUnlocked(true);
      return;
    }
    setError('Invalid password');
  };

  const handleLockWallet = () => {
    setIsUnlocked(false);
    setPassword('');
    setError('');
  };

  const handleSendTransaction = () => {
    // TODO: Implement send transaction functionality
    console.log('Send transaction clicked');
  };

  const handleReceive = () => {
    // TODO: Implement receive functionality
    console.log('Receive clicked');
  };

  const handleWalletUpdate = (updatedWalletBag: WalletBag) => {
    setWalletBag(updatedWalletBag);
  };

  useEffect(() => {
    const checkWalletBag = async () => {
      try {
        const wallet = await walletExists();
        if (!wallet) {
          redirectToOnboarding();
          return;
        }

        const result = await chrome.storage.local.get('walletBag');
        setWalletBag(result['walletBag']);
      } catch (error) {
        console.error('Error checking wallet bag:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkWalletBag();
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="w-96 h-full flex items-center justify-center">
      {isUnlocked && walletBag ? (
        <UnlockedWallet
          walletBag={walletBag}
          onLock={handleLockWallet}
          onSendTransaction={handleSendTransaction}
          onReceive={handleReceive}
          onWalletUpdate={handleWalletUpdate}
        />
      ) : (
        <LockedWallet
          password={password}
          setPassword={setPassword}
          error={error}
          isUnlocked={isUnlocked}
          onUnlock={handleUnlockWallet}
        />
      )}
    </div>
  );
}
