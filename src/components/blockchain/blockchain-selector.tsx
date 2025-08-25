'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Check, ExternalLink, TrendingUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SupportedBlockchain } from '@/types';
import { BLOCKCHAIN_CONFIGS, POPULAR_DEXS } from '@/lib/constants';
import { cn } from '@/utils';

interface BlockchainSelectorProps {
  selectedBlockchain: SupportedBlockchain;
  onSelect: (blockchain: SupportedBlockchain) => void;
  showDetails?: boolean;
}

export function BlockchainSelector({ 
  selectedBlockchain, 
  onSelect, 
  showDetails = true 
}: BlockchainSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'evm' | 'non-evm'>('all');

  const evmChains: SupportedBlockchain[] = [
    'BNB', 'Avalanche', 'Cronos', 'Pulsechain', 'Arbitrum', 
    'POL', 'Optimism'
  ];

  const filteredBlockchains = Object.keys(BLOCKCHAIN_CONFIGS).filter((blockchain) => {
    const config = BLOCKCHAIN_CONFIGS[blockchain as SupportedBlockchain];
    const matchesSearch = config.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blockchain.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'evm') {
      return matchesSearch && evmChains.includes(blockchain as SupportedBlockchain);
    } else if (filter === 'non-evm') {
      return matchesSearch && !evmChains.includes(blockchain as SupportedBlockchain);
    }
    
    return matchesSearch;
  }) as SupportedBlockchain[];

  const selectedConfig = BLOCKCHAIN_CONFIGS[selectedBlockchain];
  const popularDexs = POPULAR_DEXS[selectedBlockchain] || [];

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search blockchains..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All Chains
          </Button>
          <Button
            variant={filter === 'evm' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('evm')}
          >
            EVM Compatible
          </Button>
          <Button
            variant={filter === 'non-evm' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('non-evm')}
          >
            Non-EVM
          </Button>
        </div>
      </div>

      {/* Blockchain Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBlockchains.map((blockchain) => {
          const config = BLOCKCHAIN_CONFIGS[blockchain];
          const isSelected = selectedBlockchain === blockchain;
          const dexCount = POPULAR_DEXS[blockchain]?.length || 0;
          
          return (
            <motion.div
              key={blockchain}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "relative p-4 border rounded-lg cursor-pointer transition-all duration-200",
                isSelected 
                  ? "border-primary bg-primary/5 shadow-md" 
                  : "border-border hover:border-primary/50 hover:shadow-sm"
              )}
              onClick={() => onSelect(blockchain)}
            >
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                </div>
              )}
              
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold">{config.symbol}</span>
                </div>
                <div>
                  <h3 className="font-semibold">{config.name}</h3>
                  <p className="text-xs text-muted-foreground">{blockchain}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Native Currency:</span>
                  <Badge variant="secondary" className="text-xs">
                    {config.nativeCurrency}
                  </Badge>
                </div>
                
                {config.chainId && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Chain ID:</span>
                    <span className="font-mono">{config.chainId}</span>
                  </div>
                )}
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">DEXs Available:</span>
                  <span className="font-semibold">{dexCount}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Selected Blockchain Details */}
      {showDetails && selectedBlockchain && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold mb-4">Selected: {selectedConfig.name}</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Chain Information */}
            <div>
              <h4 className="font-medium mb-3">Chain Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Symbol:</span>
                  <span>{selectedConfig.symbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Native Currency:</span>
                  <span>{selectedConfig.nativeCurrency}</span>
                </div>
                {selectedConfig.chainId && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Chain ID:</span>
                    <span className="font-mono">{selectedConfig.chainId}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Explorer:</span>
                  <Button variant="ghost" size="sm" asChild>
                    <a href={selectedConfig.explorerUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      View
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Popular DEXs */}
            <div>
              <h4 className="font-medium mb-3">Popular DEXs ({popularDexs.length})</h4>
              <div className="space-y-2">
                {popularDexs.slice(0, 3).map((dex) => (
                  <div key={dex.name} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                    <div>
                      <div className="font-medium text-sm">{dex.name}</div>
                      {dex.trade_volume_24h && (
                        <div className="text-xs text-muted-foreground flex items-center">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          ${(dex.trade_volume_24h / 1000000).toFixed(1)}M 24h volume
                        </div>
                      )}
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                      <a href={dex.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </Button>
                  </div>
                ))}
                
                {popularDexs.length > 3 && (
                  <div className="text-xs text-muted-foreground text-center pt-2">
                    +{popularDexs.length - 3} more DEXs available
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}