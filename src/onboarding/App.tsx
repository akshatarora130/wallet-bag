import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import StepOne from './steps/stepOne';
import StepTwo from './steps/stepTwo';
import StepThree from './steps/stepThree';
import StepFour from './steps/stepFour';
import StepFive from './steps/stepFive';
import { networks } from '@/types/networks';

const App = () => {
  const [step, setStep] = useState(1);
  const [isNewUser, setIsNewUser] = useState(false);
  const [mnemonic, setMnemonic] = useState('');
  const [password, setPassword] = useState('');
  const [network, setNetwork] = useState<networks[]>([]);

  return (
    <div className="min-h-screen bg-gray-900">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      {step === 1 && <StepOne setStep={setStep} setIsNewUser={setIsNewUser} />}
      {step === 2 && (
        <StepTwo
          setStep={setStep}
          isNewUser={isNewUser}
          mnemonic={mnemonic}
          setMnemonic={setMnemonic}
        />
      )}
      {step === 3 && (
        <StepThree
          setStep={setStep}
          password={password}
          setPassword={setPassword}
        />
      )}
      {step === 4 && (
        <StepFour
          setStep={setStep}
          network={network}
          setNetwork={setNetwork}
          password={password}
          mnemonic={mnemonic}
        />
      )}
      {step === 5 && <StepFive />}
    </div>
  );
};

export default App;
