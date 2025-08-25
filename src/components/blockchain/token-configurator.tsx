'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, ExternalLink, Info, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { TokenConfig, LiquidityPool, SupportedBlockchain } from '@/types';
import { POPULAR_DEXS } from '@/lib/constants';
import { validateTokenName, validateTokenSymbol } from '@/utils';

interface TokenConfiguratorProps {
  blockchain: SupportedBlockchain;
  tokenConfig: TokenConfig;
  onConfigChange: (config: TokenConfig) => void;
}

export function TokenConfigurator({ 
  blockchain, 
  tokenConfig, 
  onConfigChange 
}: TokenConfiguratorProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [addLiquidityModalOpen, setAddLiquidityModalOpen] = useState(false);
  const [newPool, setNewPool] = useState<LiquidityPool>({
    dex_name: '',
    dex_url: '',
    liquidity_amount: 0,
    token_amount: 0
  });

  const availableDexs = POPULAR_DEXS[blockchain] || [];

  useEffect(() => {
    // Update blockchain when it changes
    onConfigChange({
      ...tokenConfig,
      blockchain
    });
  }, [blockchain]);

  const validateField = (field: string, value: any) => {
    const newErrors = { ...errors };
    
    switch (field) {
      case 'name':
        if (value && !validateTokenName(value)) {
          newErrors.name = 'Token name must be 2-50 characters, alphanumeric and spaces only';
        } else {
          delete newErrors.name;
        }
        break;
      case 'symbol':
        if (value && !validateTokenSymbol(value)) {
          newErrors.symbol = 'Token symbol must be 2-10 uppercase letters';
        } else {
          delete newErrors.symbol;
        }
        break;
      case 'decimals':
        if (value !== undefined && (value < 0 || value > 18)) {
          newErrors.decimals = 'Decimals must be between 0 and 18';
        } else {
          delete newErrors.decimals;
        }
        break;
      case 'initial_supply':
        if (value !== undefined && value < 0) {
          newErrors.initial_supply = 'Initial supply must be positive';
        } else {
          delete newErrors.initial_supply;
        }
        break;
    }
    
    setErrors(newErrors);
  };

  const updateTokenConfig = (field: keyof TokenConfig, value: any) => {
    validateField(field, value);
    onConfigChange({
      ...tokenConfig,
      [field]: value
    });
  };

  const addLiquidityPool = () => {
    if (!newPool.dex_name || !newPool.dex_url) return;
    
    const updatedPools = [...tokenConfig.liquidity_pools, newPool];
    onConfigChange({
      ...tokenConfig,
      liquidity_pools: updatedPools
    });
    
    setNewPool({
      dex_name: '',
      dex_url: '',
      liquidity_amount: 0,
      token_amount: 0
    });
    setAddLiquidityModalOpen(false);
  };

  const removeLiquidityPool = (index: number) => {
    const updatedPools = tokenConfig.liquidity_pools.filter((_, i) => i !== index);
    onConfigChange({
      ...tokenConfig,
      liquidity_pools: updatedPools
    });
  };

  const selectDex = (dex: any) => {
    setNewPool({
      ...newPool,
      dex_name: dex.name,
      dex_url: dex.url
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <h3 className="text-lg font-semibold">Token Configuration</h3>
          <div className="group relative">
            <Info className="w-4 h-4 text-muted-foreground cursor-help" />
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-popover border border-border rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none w-64 z-10">
              Configure your token details. This is optional but recommended for crypto projects.
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Basic Token Info */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="token-name">Token Name</Label>
              <Input
                id="token-name"
                value={tokenConfig.name}
                onChange={(e) => updateTokenConfig('name', e.target.value)}
                placeholder="My Awesome Token"
                error={errors.name}
              />
            </div>
            
            <div>
              <Label htmlFor="token-symbol">Token Symbol</Label>
              <Input
                id="token-symbol"
                value={tokenConfig.symbol}
                onChange={(e) => updateTokenConfig('symbol', e.target.value.toUpperCase())}
                placeholder="MAT"
                error={errors.symbol}
              />
            </div>
          </div>
          
          {/* Advanced Token Info */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="decimals">Decimals</Label>
              <Input
                id="decimals"
                type="number"
                min="0"
                max="18"
                value={tokenConfig.decimals || ''}
                onChange={(e) => updateTokenConfig('decimals', parseInt(e.target.value) || undefined)}
                placeholder="18"
                error={errors.decimals}
              />
            </div>
            
            <div>
              <Label htmlFor="initial-supply">Initial Supply</Label>
              <Input
                id="initial-supply"
                type="number"
                min="0"
                value={tokenConfig.initial_supply || ''}
                onChange={(e) => updateTokenConfig('initial_supply', parseFloat(e.target.value) || undefined)}
                placeholder="1000000"
                error={errors.initial_supply}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Liquidity Pools */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-semibold">Liquidity Pools</h3>
            <Badge variant="secondary">{tokenConfig.liquidity_pools.length}</Badge>
          </div>
          
          <Dialog open={addLiquidityModalOpen} onOpenChange={setAddLiquidityModalOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Pool
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Liquidity Pool</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                {/* Popular DEXs */}
                {availableDexs.length > 0 && (
                  <div>
                    <Label>Popular DEXs on {blockchain}</Label>
                    <div className="grid grid-cols-1 gap-2 mt-2">
                      {availableDexs.map((dex) => (
                        <button
                          key={dex.name}
                          onClick={() => selectDex(dex)}
                          className="p-3 border border-border rounded-lg text-left hover:bg-accent transition-colors"
                        >
                          <div className="font-medium">{dex.name}</div>
                          <div className="text-sm text-muted-foreground">{dex.url}</div>
                          {dex.trade_volume_24h && (
                            <div className="text-xs text-green-600">
                              ${(dex.trade_volume_24h / 1000000).toFixed(1)}M 24h volume
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Custom DEX */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>DEX Name</Label>
                    <Input
                      value={newPool.dex_name}
                      onChange={(e) => setNewPool({ ...newPool, dex_name: e.target.value })}
                      placeholder="Custom DEX"
                    />
                  </div>
                  <div>
                    <Label>DEX URL</Label>
                    <Input
                      value={newPool.dex_url}
                      onChange={(e) => setNewPool({ ...newPool, dex_url: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Liquidity Amount ({blockchain})</Label>
                    <Input
                      type="number"
                      value={newPool.liquidity_amount || ''}
                      onChange={(e) => setNewPool({ ...newPool, liquidity_amount: parseFloat(e.target.value) || 0 })}
                      placeholder="100"
                    />
                  </div>
                  <div>
                    <Label>Token Amount ({tokenConfig.symbol || 'Tokens'})</Label>
                    <Input
                      type="number"
                      value={newPool.token_amount || ''}
                      onChange={(e) => setNewPool({ ...newPool, token_amount: parseFloat(e.target.value) || 0 })}
                      placeholder="10000"
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setAddLiquidityModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={addLiquidityPool}>
                    Add Pool
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        
        {tokenConfig.liquidity_pools.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <AlertCircle className="w-8 h-8 mx-auto mb-2" />
            <p>No liquidity pools configured</p>
            <p className="text-sm">Add pools to enable trading on DEXs</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tokenConfig.liquidity_pools.map((pool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium">{pool.dex_name}</h4>
                    <Button variant="ghost" size="sm" asChild>
                      <a href={pool.dex_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </Button>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {pool.liquidity_amount ? `${pool.liquidity_amount} ${blockchain}` : 'Liquidity TBD'} • 
                    {pool.token_amount ? ` ${pool.token_amount} ${tokenConfig.symbol || 'Tokens'}` : ' Tokens TBD'}
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeLiquidityPool(index)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}