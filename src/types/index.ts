// Blockchain types
export type SupportedBlockchain = 
  | 'BNB' 
  | 'Solana' 
  | 'TRON' 
  | 'Cardano' 
  | 'SUI' 
  | 'Avalanche' 
  | 'Hedera' 
  | 'Polkadot' 
  | 'Cronos' 
  | 'Pulsechain' 
  | 'NEAR' 
  | 'Aptos' 
  | 'Arbitrum' 
  | 'ICP' 
  | 'Kaspa' 
  | 'POL' 
  | 'Algorand' 
  | 'Cosmos' 
  | 'SEI' 
  | 'Optimism' 
  | 'Vaulta';

export type PaymentCurrency = 
  | 'Bitcoin' 
  | 'Ethereum' 
  | 'Dogecoin' 
  | 'Bitcoin Cash' 
  | 'Litecoin' 
  | 'Monero' 
  | 'ZCash' 
  | SupportedBlockchain;

// User and Authentication
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  github_username?: string;
  github_id: string;
  subscription_tier: 'free' | 'premium';
  subscription_expires_at?: string;
  created_at: string;
  updated_at: string;
}

export interface UserSession {
  user: User;
  access_token?: string;
}

// Project Management
export interface Project {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  blockchain: SupportedBlockchain;
  token_name?: string;
  token_symbol?: string;
  repository_url?: string;
  deployment_status: 'draft' | 'building' | 'deployed' | 'failed';
  container_id?: string;
  canister_id?: string;
  preview_url?: string;
  live_url?: string;
  backend_type: 'supabase' | 'icp' | 'hybrid';
  created_at: string;
  updated_at: string;
}

export interface ProjectSettings {
  project_id: string;
  supabase_url?: string;
  supabase_anon_key?: string;
  icp_canister_ids?: Record<string, string>;
  environment_variables?: Record<string, string>;
  custom_domain?: string;
  ssl_enabled: boolean;
}

// Blockchain and Token Configuration
export interface TokenConfig {
  name: string;
  symbol: string;
  blockchain: SupportedBlockchain;
  initial_supply?: number;
  decimals?: number;
  liquidity_pools: LiquidityPool[];
}

export interface LiquidityPool {
  dex_name: string;
  dex_url: string;
  pair_address?: string;
  liquidity_amount?: number;
  token_amount?: number;
}

export interface DEXInfo {
  name: string;
  blockchain: SupportedBlockchain;
  url: string;
  factory_address?: string;
  router_address?: string;
  trade_volume_24h?: number;
}

// ICP Canister Management
export interface CanisterInfo {
  id: string;
  name: string;
  status: 'running' | 'stopped' | 'error';
  cycles_balance: number;
  memory_usage: number;
  compute_usage: number;
  created_at: string;
  last_updated: string;
}

export interface ICPWallet {
  principal: string;
  account_id: string;
  balance: number;
  connected: boolean;
}

// Container Management
export interface ContainerInfo {
  id: string;
  project_id: string;
  image: string;
  status: 'running' | 'stopped' | 'building' | 'error';
  ports: number[];
  environment: Record<string, string>;
  created_at: string;
}

// Payment and Subscription
export interface Subscription {
  id: string;
  user_id: string;
  stripe_subscription_id?: string;
  status: 'active' | 'inactive' | 'cancelled' | 'past_due';
  current_period_start: string;
  current_period_end: string;
  tier: 'free' | 'premium';
  payment_method: 'stripe' | 'crypto';
  crypto_payment?: CryptoPayment;
}

export interface CryptoPayment {
  currency: PaymentCurrency;
  wallet_address: string;
  amount: number;
  transaction_hash?: string;
  confirmed: boolean;
  created_at: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// Component Props
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}