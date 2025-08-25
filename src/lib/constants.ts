import { SupportedBlockchain, DEXInfo, PaymentCurrency } from '@/types';

export const SUPPORTED_BLOCKCHAINS: SupportedBlockchain[] = [
  'BNB', 'Solana', 'TRON', 'Cardano', 'SUI', 'Avalanche', 
  'Hedera', 'Polkadot', 'Cronos', 'Pulsechain', 'NEAR', 
  'Aptos', 'Arbitrum', 'ICP', 'Kaspa', 'POL', 'Algorand', 
  'Cosmos', 'SEI', 'Optimism', 'Vaulta'
];

export const PAYMENT_CURRENCIES: PaymentCurrency[] = [
  'Bitcoin', 'Ethereum', 'Dogecoin', 'Bitcoin Cash', 
  'Litecoin', 'Monero', 'ZCash', ...SUPPORTED_BLOCKCHAINS
];

export const BLOCKCHAIN_CONFIGS: Record<SupportedBlockchain, {
  name: string;
  symbol: string;
  logo: string;
  explorerUrl: string;
  rpcUrl: string;
  chainId?: number;
  nativeCurrency: string;
}> = {
  BNB: {
    name: 'BNB Smart Chain',
    symbol: 'BNB',
    logo: '/logos/bnb.png',
    explorerUrl: 'https://bscscan.com',
    rpcUrl: 'https://bsc-dataseed.binance.org/',
    chainId: 56,
    nativeCurrency: 'BNB'
  },
  Solana: {
    name: 'Solana',
    symbol: 'SOL',
    logo: '/logos/solana.png',
    explorerUrl: 'https://explorer.solana.com',
    rpcUrl: 'https://api.mainnet-beta.solana.com',
    nativeCurrency: 'SOL'
  },
  TRON: {
    name: 'TRON',
    symbol: 'TRX',
    logo: '/logos/tron.png',
    explorerUrl: 'https://tronscan.org',
    rpcUrl: 'https://api.trongrid.io',
    nativeCurrency: 'TRX'
  },
  Cardano: {
    name: 'Cardano',
    symbol: 'ADA',
    logo: '/logos/cardano.png',
    explorerUrl: 'https://cardanoscan.io',
    rpcUrl: 'https://cardano-mainnet.blockfrost.io/api/v0',
    nativeCurrency: 'ADA'
  },
  SUI: {
    name: 'Sui Network',
    symbol: 'SUI',
    logo: '/logos/sui.png',
    explorerUrl: 'https://suiexplorer.com',
    rpcUrl: 'https://fullnode.mainnet.sui.io',
    nativeCurrency: 'SUI'
  },
  Avalanche: {
    name: 'Avalanche',
    symbol: 'AVAX',
    logo: '/logos/avalanche.png',
    explorerUrl: 'https://snowtrace.io',
    rpcUrl: 'https://api.avax.network/ext/bc/C/rpc',
    chainId: 43114,
    nativeCurrency: 'AVAX'
  },
  Hedera: {
    name: 'Hedera',
    symbol: 'HBAR',
    logo: '/logos/hedera.png',
    explorerUrl: 'https://hashscan.io',
    rpcUrl: 'https://mainnet-public.mirrornode.hedera.com',
    nativeCurrency: 'HBAR'
  },
  Polkadot: {
    name: 'Polkadot',
    symbol: 'DOT',
    logo: '/logos/polkadot.png',
    explorerUrl: 'https://polkadot.subscan.io',
    rpcUrl: 'https://rpc.polkadot.io',
    nativeCurrency: 'DOT'
  },
  Cronos: {
    name: 'Cronos',
    symbol: 'CRO',
    logo: '/logos/cronos.png',
    explorerUrl: 'https://cronoscan.com',
    rpcUrl: 'https://evm.cronos.org',
    chainId: 25,
    nativeCurrency: 'CRO'
  },
  Pulsechain: {
    name: 'PulseChain',
    symbol: 'PLS',
    logo: '/logos/pulsechain.png',
    explorerUrl: 'https://scan.pulsechain.com',
    rpcUrl: 'https://rpc.pulsechain.com',
    chainId: 369,
    nativeCurrency: 'PLS'
  },
  NEAR: {
    name: 'NEAR Protocol',
    symbol: 'NEAR',
    logo: '/logos/near.png',
    explorerUrl: 'https://explorer.near.org',
    rpcUrl: 'https://rpc.mainnet.near.org',
    nativeCurrency: 'NEAR'
  },
  Aptos: {
    name: 'Aptos',
    symbol: 'APT',
    logo: '/logos/aptos.png',
    explorerUrl: 'https://explorer.aptoslabs.com',
    rpcUrl: 'https://fullnode.mainnet.aptoslabs.com/v1',
    nativeCurrency: 'APT'
  },
  Arbitrum: {
    name: 'Arbitrum One',
    symbol: 'ETH',
    logo: '/logos/arbitrum.png',
    explorerUrl: 'https://arbiscan.io',
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    chainId: 42161,
    nativeCurrency: 'ETH'
  },
  ICP: {
    name: 'Internet Computer',
    symbol: 'ICP',
    logo: '/logos/icp.png',
    explorerUrl: 'https://dashboard.internetcomputer.org',
    rpcUrl: 'https://ic0.app',
    nativeCurrency: 'ICP'
  },
  Kaspa: {
    name: 'Kaspa',
    symbol: 'KAS',
    logo: '/logos/kaspa.png',
    explorerUrl: 'https://explorer.kaspa.org',
    rpcUrl: 'https://api.kaspa.org',
    nativeCurrency: 'KAS'
  },
  POL: {
    name: 'Polygon',
    symbol: 'MATIC',
    logo: '/logos/polygon.png',
    explorerUrl: 'https://polygonscan.com',
    rpcUrl: 'https://polygon-rpc.com',
    chainId: 137,
    nativeCurrency: 'MATIC'
  },
  Algorand: {
    name: 'Algorand',
    symbol: 'ALGO',
    logo: '/logos/algorand.png',
    explorerUrl: 'https://algoexplorer.io',
    rpcUrl: 'https://mainnet-api.algonode.cloud',
    nativeCurrency: 'ALGO'
  },
  Cosmos: {
    name: 'Cosmos Hub',
    symbol: 'ATOM',
    logo: '/logos/cosmos.png',
    explorerUrl: 'https://www.mintscan.io/cosmos',
    rpcUrl: 'https://cosmos-rpc.polkachu.com',
    nativeCurrency: 'ATOM'
  },
  SEI: {
    name: 'Sei Network',
    symbol: 'SEI',
    logo: '/logos/sei.png',
    explorerUrl: 'https://www.seiscan.app',
    rpcUrl: 'https://rpc.sei-apis.com',
    nativeCurrency: 'SEI'
  },
  Optimism: {
    name: 'Optimism',
    symbol: 'ETH',
    logo: '/logos/optimism.png',
    explorerUrl: 'https://optimistic.etherscan.io',
    rpcUrl: 'https://mainnet.optimism.io',
    chainId: 10,
    nativeCurrency: 'ETH'
  },
  Vaulta: {
    name: 'Vaulta',
    symbol: 'VLT',
    logo: '/logos/vaulta.png',
    explorerUrl: 'https://explorer.vaulta.com',
    rpcUrl: 'https://rpc.vaulta.com',
    nativeCurrency: 'VLT'
  }
};

export const POPULAR_DEXS: Record<SupportedBlockchain, DEXInfo[]> = {
  BNB: [
    { name: 'PancakeSwap', blockchain: 'BNB', url: 'https://pancakeswap.finance', trade_volume_24h: 100000000 },
    { name: 'Biswap', blockchain: 'BNB', url: 'https://biswap.org', trade_volume_24h: 20000000 }
  ],
  Solana: [
    { name: 'Raydium', blockchain: 'Solana', url: 'https://raydium.io', trade_volume_24h: 150000000 },
    { name: 'Orca', blockchain: 'Solana', url: 'https://www.orca.so', trade_volume_24h: 80000000 }
  ],
  Arbitrum: [
    { name: 'Uniswap V3', blockchain: 'Arbitrum', url: 'https://app.uniswap.org', trade_volume_24h: 200000000 },
    { name: 'Camelot', blockchain: 'Arbitrum', url: 'https://app.camelot.exchange', trade_volume_24h: 50000000 }
  ],
  Optimism: [
    { name: 'Uniswap V3', blockchain: 'Optimism', url: 'https://app.uniswap.org', trade_volume_24h: 100000000 },
    { name: 'Velodrome', blockchain: 'Optimism', url: 'https://app.velodrome.finance', trade_volume_24h: 30000000 }
  ],
  POL: [
    { name: 'Uniswap V3', blockchain: 'POL', url: 'https://app.uniswap.org', trade_volume_24h: 120000000 },
    { name: 'QuickSwap', blockchain: 'POL', url: 'https://quickswap.exchange', trade_volume_24h: 40000000 }
  ],
  Avalanche: [
    { name: 'Trader Joe', blockchain: 'Avalanche', url: 'https://traderjoexyz.com', trade_volume_24h: 60000000 },
    { name: 'Pangolin', blockchain: 'Avalanche', url: 'https://pangolin.exchange', trade_volume_24h: 15000000 }
  ],
  // Add more DEX mappings for other blockchains
  TRON: [{ name: 'SunSwap', blockchain: 'TRON', url: 'https://sunswap.com', trade_volume_24h: 25000000 }],
  Cardano: [{ name: 'SundaeSwap', blockchain: 'Cardano', url: 'https://sundaeswap.finance', trade_volume_24h: 5000000 }],
  SUI: [{ name: 'Cetus', blockchain: 'SUI', url: 'https://www.cetus.zone', trade_volume_24h: 10000000 }],
  Hedera: [{ name: 'SaucerSwap', blockchain: 'Hedera', url: 'https://www.saucerswap.finance', trade_volume_24h: 2000000 }],
  Polkadot: [{ name: 'HydraDX', blockchain: 'Polkadot', url: 'https://hydradx.io', trade_volume_24h: 8000000 }],
  Cronos: [{ name: 'VVS Finance', blockchain: 'Cronos', url: 'https://vvs.finance', trade_volume_24h: 12000000 }],
  Pulsechain: [{ name: 'PulseX', blockchain: 'Pulsechain', url: 'https://app.pulsex.com', trade_volume_24h: 5000000 }],
  NEAR: [{ name: 'Ref Finance', blockchain: 'NEAR', url: 'https://app.ref.finance', trade_volume_24h: 15000000 }],
  Aptos: [{ name: 'PancakeSwap', blockchain: 'Aptos', url: 'https://aptos.pancakeswap.finance', trade_volume_24h: 8000000 }],
  ICP: [{ name: 'ICPSwap', blockchain: 'ICP', url: 'https://app.icpswap.com', trade_volume_24h: 3000000 }],
  Kaspa: [{ name: 'KaspaSwap', blockchain: 'Kaspa', url: 'https://kaspaswap.com', trade_volume_24h: 1000000 }],
  Algorand: [{ name: 'Tinyman', blockchain: 'Algorand', url: 'https://tinyman.org', trade_volume_24h: 2000000 }],
  Cosmos: [{ name: 'Osmosis', blockchain: 'Cosmos', url: 'https://app.osmosis.zone', trade_volume_24h: 20000000 }],
  SEI: [{ name: 'Astroport', blockchain: 'SEI', url: 'https://astroport.fi', trade_volume_24h: 5000000 }],
  Vaulta: [{ name: 'VaultaSwap', blockchain: 'Vaulta', url: 'https://swap.vaulta.com', trade_volume_24h: 500000 }]
};

export const SUBSCRIPTION_PRICES = {
  monthly: 20, // USD
  yearly: 200, // USD (save 2 months)
};

export const CONTAINER_LIMITS = {
  free: {
    max_projects: 3,
    max_containers: 1,
    container_memory: '512MB',
    container_cpu: '0.5',
    storage: '1GB'
  },
  premium: {
    max_projects: 50,
    max_containers: 10,
    container_memory: '2GB',
    container_cpu: '2',
    storage: '20GB'
  }
};