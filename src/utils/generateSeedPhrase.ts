import { generateMnemonic } from 'bip39';

const generateSeedPhrase = () => {
  return generateMnemonic();
};

export default generateSeedPhrase;
