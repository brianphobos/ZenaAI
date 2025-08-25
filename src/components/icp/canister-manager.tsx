'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Server, 
  Play, 
  Pause, 
  Trash2, 
  Plus, 
  RefreshCw, 
  BarChart3,
  AlertTriangle,
  Clock,
  Cpu,
  HardDrive,
  Zap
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
import { CanisterInfo } from '@/types';
import { formatDate } from '@/utils';
import { toast } from 'react-hot-toast';

interface CanisterManagerProps {
  projectId: string;
  canisters: CanisterInfo[];
  onCanisterChange: (canisters: CanisterInfo[]) => void;
}

const statusColors = {
  running: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  stopped: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
  error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
};

export function CanisterManager({ projectId, canisters, onCanisterChange }: CanisterManagerProps) {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newCanisterName, setNewCanisterName] = useState('');
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const handleAction = async (canisterId: string, action: string) => {
    setLoading(prev => ({ ...prev, [canisterId]: true }));
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const updatedCanisters = canisters.map(canister => {
        if (canister.id === canisterId) {
          let newStatus: CanisterInfo['status'] = canister.status;
          
          switch (action) {
            case 'start':
              newStatus = 'running';
              break;
            case 'stop':
              newStatus = 'stopped';
              break;
            case 'refresh':
              // Update cycles balance (simulate)
              return {
                ...canister,
                cycles_balance: Math.random() * 1000000000000,
                last_updated: new Date().toISOString()
              };
          }
          
          return {
            ...canister,
            status: newStatus,
            last_updated: new Date().toISOString()
          };
        }
        return canister;
      });
      
      onCanisterChange(updatedCanisters);
      toast.success(`Canister ${action}ed successfully`);
    } catch (error) {
      toast.error(`Failed to ${action} canister`);
    } finally {
      setLoading(prev => ({ ...prev, [canisterId]: false }));
    }
  };

  const createCanister = async () => {
    if (!newCanisterName.trim()) return;
    
    setLoading(prev => ({ ...prev, 'create': true }));
    
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const newCanister: CanisterInfo = {
        id: `can-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: newCanisterName,
        status: 'stopped',
        cycles_balance: 1000000000000, // 1T cycles
        memory_usage: 0,
        compute_usage: 0,
        created_at: new Date().toISOString(),
        last_updated: new Date().toISOString()
      };
      
      onCanisterChange([...canisters, newCanister]);
      setNewCanisterName('');
      setCreateModalOpen(false);
      toast.success('Canister created successfully!');
    } catch (error) {
      toast.error('Failed to create canister');
    } finally {
      setLoading(prev => ({ ...prev, 'create': false }));
    }
  };

  const deleteCanister = async (canisterId: string) => {
    if (!confirm('Are you sure you want to delete this canister? This action cannot be undone.')) {
      return;
    }
    
    setLoading(prev => ({ ...prev, [canisterId]: true }));
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const updatedCanisters = canisters.filter(canister => canister.id !== canisterId);
      onCanisterChange(updatedCanisters);
      toast.success('Canister deleted successfully');
    } catch (error) {
      toast.error('Failed to delete canister');
    } finally {
      setLoading(prev => ({ ...prev, [canisterId]: false }));
    }
  };

  const formatCycles = (cycles: number) => {
    if (cycles >= 1e12) return `${(cycles / 1e12).toFixed(2)}T`;
    if (cycles >= 1e9) return `${(cycles / 1e9).toFixed(2)}B`;
    if (cycles >= 1e6) return `${(cycles / 1e6).toFixed(2)}M`;
    return cycles.toLocaleString();
  };

  const getCyclesColor = (cycles: number) => {
    if (cycles < 100000000) return 'text-red-600'; // < 100M cycles
    if (cycles < 1000000000) return 'text-yellow-600'; // < 1B cycles
    return 'text-green-600';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Server className="w-5 h-5" />
          <h3 className="text-lg font-semibold">ICP Canisters</h3>
          <Badge variant="secondary">{canisters.length}</Badge>
        </div>
        
        <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Canister
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Canister</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="canister-name">Canister Name</Label>
                <Input
                  id="canister-name"
                  value={newCanisterName}
                  onChange={(e) => setNewCanisterName(e.target.value)}
                  placeholder="my-backend-canister"
                />
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-blue-800 dark:text-blue-200">
                    <p className="font-medium">Creating a canister will:</p>
                    <ul className="mt-1 space-y-1">
                      <li>• Deploy a new canister on the Internet Computer</li>
                      <li>• Initialize with 1T cycles (~$1.30 USD)</li>
                      <li>• Provide HTTP endpoints for your application</li>
                      <li>• Enable decentralized hosting</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setCreateModalOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={createCanister} 
                  disabled={loading.create || !newCanisterName.trim()}
                >
                  {loading.create ? 'Creating...' : 'Create Canister'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {canisters.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Server className="w-8 h-8 text-muted-foreground" />
          </div>
          <h4 className="text-lg font-medium mb-2">No Canisters Yet</h4>
          <p className="text-muted-foreground mb-6">
            Create your first canister to deploy your application on the Internet Computer
          </p>
          <Button onClick={() => setCreateModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Canister
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {canisters.map((canister) => (
            <motion.div
              key={canister.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-border rounded-lg p-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold">{canister.name}</h4>
                    <Badge className={statusColors[canister.status]}>
                      {canister.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground font-mono">{canister.id}</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  {canister.status === 'stopped' && (
                    <Button
                      size="sm"
                      onClick={() => handleAction(canister.id, 'start')}
                      disabled={loading[canister.id]}
                    >
                      <Play className="w-3 h-3 mr-1" />
                      Start
                    </Button>
                  )}
                  
                  {canister.status === 'running' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleAction(canister.id, 'stop')}
                      disabled={loading[canister.id]}
                    >
                      <Pause className="w-3 h-3 mr-1" />
                      Stop
                    </Button>
                  )}
                  
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAction(canister.id, 'refresh')}
                    disabled={loading[canister.id]}
                  >
                    <RefreshCw className={`w-3 h-3 ${loading[canister.id] ? 'animate-spin' : ''}`} />
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteCanister(canister.id)}
                    disabled={loading[canister.id]}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              
              {/* Canister Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-blue-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Cycles</p>
                    <p className={`text-sm font-medium ${getCyclesColor(canister.cycles_balance)}`}>
                      {formatCycles(canister.cycles_balance)}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <HardDrive className="w-4 h-4 text-green-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Memory</p>
                    <p className="text-sm font-medium">{canister.memory_usage}MB</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Cpu className="w-4 h-4 text-purple-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Compute</p>
                    <p className="text-sm font-medium">{canister.compute_usage}%</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Updated</p>
                    <p className="text-sm font-medium">{formatDate(canister.last_updated)}</p>
                  </div>
                </div>
              </div>
              
              {/* Low Cycles Warning */}
              {canister.cycles_balance < 100000000 && (
                <div className="mt-4 p-3 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-red-800 dark:text-red-200">
                        Low Cycles Warning
                      </p>
                      <p className="text-xs text-red-700 dark:text-red-300 mt-1">
                        This canister is running low on cycles and may stop functioning. 
                        Top up cycles to keep it running.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}