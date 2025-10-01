import axios from 'axios';
import { networks } from '@/types/networks';

const getBalance = async (address: string, network: networks) => {
  const rpcUrl =
    network === networks.SOLANA
      ? import.meta.env.VITE_SOL_URL || ''
      : import.meta.env.VITE_ETH_URL || '';

  const method = network == networks.SOLANA ? 'getBalance' : 'eth_getBalance';
  const params = network == networks.SOLANA ? [address] : [address, 'latest'];

  const response = await axios.post(rpcUrl, {
    jsonrpc: '2.0',
    method: method,
    params: params,
    id: '1',
  });

  const result =
    network === networks.SOLANA
      ? response.data.result.value
      : response.data.result;

  if (network === networks.SOLANA) {
    const balanceInSol = result / 1e9;
    return balanceInSol;
  }

  const balanceInEth = Number(BigInt(result) / BigInt(1e18));
  return balanceInEth;
};

export default getBalance;
