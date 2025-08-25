'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  RefreshCw, 
  Copy, 
  ExternalLink, 
  AlertCircle, 
  CheckCircle,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ICPWallet } from '@/types';
import { shortenAddress, copyToClipboard } from '@/utils';
import { toast } from 'react-hot-toast';

interface ICPWalletConnectorProps {
  onWalletConnect: (wallet: ICPWallet) => void;
  currentWallet?: ICPWallet;
}

export function ICPWalletConnector({ onWalletConnect, currentWallet }: ICPWalletConnectorProps) {
  const [connecting, setConnecting] = useState(false);
  const [wallet, setWallet] = useState<ICPWallet | null>(currentWallet || null);
  const [balance, setBalance] = useState<number>(0);
  const [refreshingBalance, setRefreshingBalance] = useState(false);

  // Check for Internet Identity or other ICP wallet providers
  const checkWalletAvailability = () => {
    return typeof window !== 'undefined' && (
      (window as any).ic?.plug ||
      (window as any).ic?.infinityWallet ||
      (window as any).ic?.bitfinity ||
      // Fallback - we'll create a mock connection for demo
      true
    );
  };

  const connectWallet = async () => {
    setConnecting(true);
    
    try {
      // Check if any ICP wallet is available
      if (!checkWalletAvailability()) {
        throw new Error('No ICP wallet found. Please install Plug, Infinity Wallet, or Bitfinity.');
      }

      // Try to connect to Plug wallet first
      if ((window as any).ic?.plug) {
        await connectPlug();
      } else {
        // For demo purposes, create a mock wallet connection
        await connectMockWallet();
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to connect wallet');
    } finally {
      setConnecting(false);
    }
  };

  const connectPlug = async () => {
    const plug = (window as any).ic.plug;
    
    try {
      const publicKey = await plug.requestConnect({
        whitelist: ["rdmx6-jaaaa-aaaah-qdrqq-cai"], // Example canister ID
        host: "https://mainnet.dfinity.network"
      });

      if (publicKey) {
        const principal = await plug.agent.getPrincipal();
        const accountId = await plug.getAccountId();
        const balance = await plug.requestBalance();

        const connectedWallet: ICPWallet = {
          principal: principal.toString(),
          account_id: accountId,
          balance: parseFloat(balance[0]?.amount || '0') / 100000000, // Convert from e8s
          connected: true
        };

        setWallet(connectedWallet);
        setBalance(connectedWallet.balance);
        onWalletConnect(connectedWallet);
        toast.success('Plug wallet connected successfully!');
      }
    } catch (error: any) {
      throw new Error('Failed to connect to Plug wallet');
    }
  };

  const connectMockWallet = async () => {
    // Simulate wallet connection for demo
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockWallet: ICPWallet = {
      principal: "rdmx6-jaaaa-aaaah-qdrqq-cai",
      account_id: "a4ac33c6a25071abe91eceaa08b8f56c870b441b8b86995dca937eea42c9d2e6",
      balance: 12.45678901,
      connected: true
    };

    setWallet(mockWallet);
    setBalance(mockWallet.balance);
    onWalletConnect(mockWallet);
    toast.success('Demo wallet connected successfully!');
  };

  const disconnectWallet = () => {
    setWallet(null);
    setBalance(0);
    onWalletConnect({
      principal: '',
      account_id: '',
      balance: 0,
      connected: false
    });
    toast.success('Wallet disconnected');
  };

  const refreshBalance = async () => {
    if (!wallet) return;
    
    setRefreshingBalance(true);
    
    try {
      // In a real implementation, this would fetch the actual balance
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock balance update
      const newBalance = Math.random() * 20;
      setBalance(newBalance);
      
      const updatedWallet = { ...wallet, balance: newBalance };
      setWallet(updatedWallet);
      onWalletConnect(updatedWallet);
      
      toast.success('Balance updated');
    } catch (error) {
      toast.error('Failed to refresh balance');
    } finally {
      setRefreshingBalance(false);
    }
  };

  const handleCopyAddress = async (address: string, type: string) => {
    const success = await copyToClipboard(address);
    if (success) {
      toast.success(`${type} copied to clipboard`);
    } else {
      toast.error('Failed to copy to clipboard');
    }
  };

  const openInExplorer = (identifier: string) => {
    const url = `https://dashboard.internetcomputer.org/account/${identifier}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Wallet className="w-5 h-5" />
          <h3 className="text-lg font-semibold">ICP Wallet</h3>
          {wallet?.connected && (
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Connected
            </Badge>
          )}
        </div>
        
        {wallet?.connected && (
          <Button variant="outline" size="sm" onClick={disconnectWallet}>
            Disconnect
          </Button>
        )}
      </div>

      {!wallet?.connected ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Wallet className="w-8 h-8 text-primary" />
          </div>
          
          <h4 className="text-lg font-medium mb-2">Connect Your ICP Wallet</h4>
          <p className="text-muted-foreground mb-6">
            Connect your Internet Computer wallet to manage canisters and deploy your applications
          </p>
          
          <Button onClick={connectWallet} disabled={connecting} className="w-full sm:w-auto">
            {connecting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Wallet className="w-4 h-4 mr-2" />
                Connect Wallet
              </>
            )}
          </Button>
          
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800 dark:text-blue-200">
                <p className="font-medium">Supported Wallets:</p>
                <ul className="mt-1 space-y-1">
                  <li>• Plug Wallet (Recommended)</li>
                  <li>• Infinity Wallet</li>
                  <li>• Bitfinity Wallet</li>
                  <li>• Internet Identity (Coming Soon)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Wallet Info */}
          <div className="grid gap-4">
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Principal ID</span>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopyAddress(wallet.principal, 'Principal ID')}
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openInExplorer(wallet.principal)}
                  >
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <p className="font-mono text-sm break-all">{wallet.principal}</p>
            </div>
            
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Account ID</span>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopyAddress(wallet.account_id, 'Account ID')}
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openInExplorer(wallet.account_id)}
                  >
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <p className="font-mono text-sm break-all">{shortenAddress(wallet.account_id, 8, 8)}</p>
            </div>
          </div>

          {/* Balance */}
          <div className="p-4 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">ICP Balance</p>
                <p className="text-2xl font-bold">
                  {balance.toFixed(8)} ICP
                </p>
                <p className="text-sm text-muted-foreground">
                  ≈ ${(balance * 12.34).toFixed(2)} USD
                </p>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={refreshBalance}
                disabled={refreshingBalance}
              >
                <RefreshCw className={`w-4 h-4 ${refreshingBalance ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>

          {/* Wallet Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="w-full">
              <ExternalLink className="w-4 h-4 mr-2" />
              View in Explorer
            </Button>
            <Button variant="outline" className="w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Data
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}