'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  ExternalLink, 
  Plus, 
  Minus, 
  RefreshCw, 
  BarChart3,
  DollarSign,
  Wallet,
  ArrowUpDown,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { SupportedBlockchain, LiquidityPool } from '@/types';
import { POPULAR_DEXS } from '@/lib/constants';
import { toast } from 'react-hot-toast';

interface DEXIntegrationProps {
  blockchain: SupportedBlockchain;
  tokenSymbol: string;
  tokenName: string;
  liquidityPools: LiquidityPool[];
  onPoolsChange: (pools: LiquidityPool[]) => void;
}

interface PoolStats {
  tvl: number;
  volume24h: number;
  fees24h: number;
  apr: number;
  price: number;
  priceChange24h: number;
}

export function DEXIntegration({ 
  blockchain, 
  tokenSymbol, 
  tokenName, 
  liquidityPools, 
  onPoolsChange 
}: DEXIntegrationProps) {
  const [selectedDex, setSelectedDex] = useState<string>('');
  const [liquidityAmount, setLiquidityAmount] = useState('');
  const [tokenAmount, setTokenAmount] = useState('');
  const [addLiquidityModalOpen, setAddLiquidityModalOpen] = useState(false);
  const [removeLiquidityModalOpen, setRemoveLiquidityModalOpen] = useState(false);
  const [selectedPool, setSelectedPool] = useState<LiquidityPool | null>(null);
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [poolStats, setPoolStats] = useState<Record<string, PoolStats>>({});

  const availableDexs = POPULAR_DEXS[blockchain] || [];

  // Mock pool statistics
  useEffect(() => {
    const mockStats: Record<string, PoolStats> = {};
    liquidityPools.forEach((pool, index) => {
      mockStats[pool.dex_name] = {
        tvl: Math.random() * 10000000 + 100000,
        volume24h: Math.random() * 1000000 + 50000,
        fees24h: Math.random() * 10000 + 1000,
        apr: Math.random() * 100 + 10,
        price: Math.random() * 100 + 1,
        priceChange24h: (Math.random() - 0.5) * 20
      };
    });
    setPoolStats(mockStats);
  }, [liquidityPools]);

  const addLiquidity = async () => {
    if (!selectedDex || !liquidityAmount || !tokenAmount) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(prev => ({ ...prev, 'add': true }));

    try {
      await new Promise(resolve => setTimeout(resolve, 3000));

      const selectedDexInfo = availableDexs.find(dex => dex.name === selectedDex);
      if (!selectedDexInfo) return;

      const newPool: LiquidityPool = {
        dex_name: selectedDex,
        dex_url: selectedDexInfo.url,
        liquidity_amount: parseFloat(liquidityAmount),
        token_amount: parseFloat(tokenAmount),
        pair_address: '0x' + Math.random().toString(16).substr(2, 40)
      };

      const existingPoolIndex = liquidityPools.findIndex(pool => pool.dex_name === selectedDex);
      
      if (existingPoolIndex >= 0) {
        // Update existing pool
        const updatedPools = [...liquidityPools];
        updatedPools[existingPoolIndex] = {
          ...updatedPools[existingPoolIndex],
          liquidity_amount: (updatedPools[existingPoolIndex].liquidity_amount || 0) + parseFloat(liquidityAmount),
          token_amount: (updatedPools[existingPoolIndex].token_amount || 0) + parseFloat(tokenAmount)
        };
        onPoolsChange(updatedPools);
      } else {
        // Add new pool
        onPoolsChange([...liquidityPools, newPool]);
      }

      setLiquidityAmount('');
      setTokenAmount('');
      setSelectedDex('');
      setAddLiquidityModalOpen(false);
      toast.success('Liquidity added successfully!');
    } catch (error) {
      toast.error('Failed to add liquidity');
    } finally {
      setLoading(prev => ({ ...prev, 'add': false }));
    }
  };

  const removeLiquidity = async () => {
    if (!selectedPool || !liquidityAmount || !tokenAmount) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(prev => ({ ...prev, 'remove': true }));

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const updatedPools = liquidityPools.map(pool => {
        if (pool.dex_name === selectedPool.dex_name) {
          return {
            ...pool,
            liquidity_amount: Math.max(0, (pool.liquidity_amount || 0) - parseFloat(liquidityAmount)),
            token_amount: Math.max(0, (pool.token_amount || 0) - parseFloat(tokenAmount))
          };
        }
        return pool;
      }).filter(pool => (pool.liquidity_amount || 0) > 0);

      onPoolsChange(updatedPools);
      setRemoveLiquidityModalOpen(false);
      setSelectedPool(null);
      setLiquidityAmount('');
      setTokenAmount('');
      toast.success('Liquidity removed successfully!');
    } catch (error) {
      toast.error('Failed to remove liquidity');
    } finally {
      setLoading(prev => ({ ...prev, 'remove': false }));
    }
  };

  const formatNumber = (num: number, decimals = 2) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(decimals)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(decimals)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(decimals)}K`;
    return `$${num.toFixed(decimals)}`;
  };

  const refreshPoolData = async (poolName: string) => {
    setLoading(prev => ({ ...prev, [poolName]: true }));
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Update mock stats
      setPoolStats(prev => ({
        ...prev,
        [poolName]: {
          ...prev[poolName],
          tvl: Math.random() * 10000000 + 100000,
          volume24h: Math.random() * 1000000 + 50000,
          fees24h: Math.random() * 10000 + 1000,
          apr: Math.random() * 100 + 10,
          price: Math.random() * 100 + 1,
          priceChange24h: (Math.random() - 0.5) * 20
        }
      }));
      
      toast.success('Pool data refreshed');
    } catch (error) {
      toast.error('Failed to refresh pool data');
    } finally {
      setLoading(prev => ({ ...prev, [poolName]: false }));
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5" />
          <h3 className="text-lg font-semibold">DEX Liquidity Pools</h3>
          <Badge variant="secondary">{liquidityPools.length}</Badge>
        </div>
        
        <div className="flex space-x-2">
          <Dialog open={addLiquidityModalOpen} onOpenChange={setAddLiquidityModalOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Liquidity
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Liquidity to DEX</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div>
                  <Label>Select DEX</Label>
                  <select
                    value={selectedDex}
                    onChange={(e) => setSelectedDex(e.target.value)}
                    className="input-field mt-1"
                  >
                    <option value="">Choose a DEX</option>
                    {availableDexs.map((dex) => (
                      <option key={dex.name} value={dex.name}>
                        {dex.name} - {formatNumber(dex.trade_volume_24h || 0)} 24h volume
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>{blockchain} Amount</Label>
                    <Input
                      type="number"
                      value={liquidityAmount}
                      onChange={(e) => setLiquidityAmount(e.target.value)}
                      placeholder="100"
                    />
                  </div>
                  <div>
                    <Label>{tokenSymbol} Amount</Label>
                    <Input
                      type="number"
                      value={tokenAmount}
                      onChange={(e) => setTokenAmount(e.target.value)}
                      placeholder="10000"
                    />
                  </div>
                </div>
                
                <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-blue-800 dark:text-blue-200">
                      <p className="font-medium">Adding Liquidity Will:</p>
                      <ul className="mt-1 space-y-1">
                        <li>• Create a trading pair on the selected DEX</li>
                        <li>• Lock your tokens in the liquidity pool</li>
                        <li>• Earn trading fees from swaps</li>
                        <li>• Expose you to impermanent loss risk</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setAddLiquidityModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={addLiquidity} disabled={loading.add}>
                    {loading.add ? 'Adding...' : 'Add Liquidity'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {liquidityPools.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-muted-foreground" />
          </div>
          <h4 className="text-lg font-medium mb-2">No Liquidity Pools Yet</h4>
          <p className="text-muted-foreground mb-6">
            Add liquidity to DEXs to enable trading for your token
          </p>
          <Button onClick={() => setAddLiquidityModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Pool
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {liquidityPools.map((pool, index) => {
            const stats = poolStats[pool.dex_name] || {};
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-border rounded-lg p-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-semibold">{pool.dex_name}</h4>
                      <Badge variant="outline">
                        {tokenSymbol}/{blockchain === 'BNB' ? 'WBNB' : blockchain}
                      </Badge>
                      <Button variant="ghost" size="sm" asChild>
                        <a href={pool.dex_url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </Button>
                    </div>
                    {pool.pair_address && (
                      <p className="text-xs text-muted-foreground font-mono">
                        Pair: {pool.pair_address}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => refreshPoolData(pool.dex_name)}
                      disabled={loading[pool.dex_name]}
                    >
                      <RefreshCw className={`w-3 h-3 ${loading[pool.dex_name] ? 'animate-spin' : ''}`} />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedPool(pool);
                        setRemoveLiquidityModalOpen(true);
                      }}
                    >
                      <Minus className="w-3 h-3 mr-1" />
                      Remove
                    </Button>
                  </div>
                </div>
                
                {/* Pool Stats */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Your Liquidity</p>
                    <p className="text-sm font-medium">
                      {pool.liquidity_amount} {blockchain}
                    </p>
                    <p className="text-sm font-medium">
                      {pool.token_amount} {tokenSymbol}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-muted-foreground">TVL</p>
                    <p className="text-sm font-medium">{formatNumber(stats.tvl || 0)}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-muted-foreground">24h Volume</p>
                    <p className="text-sm font-medium">{formatNumber(stats.volume24h || 0)}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-muted-foreground">24h Fees</p>
                    <p className="text-sm font-medium">{formatNumber(stats.fees24h || 0)}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-muted-foreground">APR</p>
                    <p className={`text-sm font-medium ${
                      (stats.apr || 0) > 50 ? 'text-green-600' : 'text-yellow-600'
                    }`}>
                      {(stats.apr || 0).toFixed(2)}%
                    </p>
                  </div>
                </div>
                
                {/* Price Info */}
                {stats.price && (
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Token Price</p>
                        <p className="text-sm font-medium">${stats.price.toFixed(4)}</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <ArrowUpDown className={`w-3 h-3 ${
                          stats.priceChange24h >= 0 ? 'text-green-500' : 'text-red-500'
                        }`} />
                        <span className={`text-xs font-medium ${
                          stats.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {stats.priceChange24h >= 0 ? '+' : ''}{stats.priceChange24h.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        <BarChart3 className="w-3 h-3 mr-1" />
                        Analytics
                      </Button>
                      <Button size="sm">
                        <Plus className="w-3 h-3 mr-1" />
                        Add More
                      </Button>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Remove Liquidity Modal */}
      <Dialog open={removeLiquidityModalOpen} onOpenChange={setRemoveLiquidityModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove Liquidity from {selectedPool?.dex_name}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm font-medium mb-2">Current Position:</p>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>{blockchain}:</span>
                  <span>{selectedPool?.liquidity_amount || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span>{tokenSymbol}:</span>
                  <span>{selectedPool?.token_amount || 0}</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>{blockchain} to Remove</Label>
                <Input
                  type="number"
                  value={liquidityAmount}
                  onChange={(e) => setLiquidityAmount(e.target.value)}
                  placeholder="0"
                  max={selectedPool?.liquidity_amount || 0}
                />
              </div>
              <div>
                <Label>{tokenSymbol} to Remove</Label>
                <Input
                  type="number"
                  value={tokenAmount}
                  onChange={(e) => setTokenAmount(e.target.value)}
                  placeholder="0"
                  max={selectedPool?.token_amount || 0}
                />
              </div>
            </div>
            
            <div className="bg-yellow-50 dark:bg-yellow-950/20 p-4 rounded-lg">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-yellow-800 dark:text-yellow-200">
                  <p className="font-medium">Removing Liquidity Will:</p>
                  <ul className="mt-1 space-y-1">
                    <li>• Return your tokens to your wallet</li>
                    <li>• Stop earning trading fees from this pool</li>
                    <li>• May incur gas fees for the transaction</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setRemoveLiquidityModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={removeLiquidity} disabled={loading.remove} variant="destructive">
                {loading.remove ? 'Removing...' : 'Remove Liquidity'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}