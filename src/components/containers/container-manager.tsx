'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Container, 
  Play, 
  Pause, 
  Trash2, 
  RefreshCw, 
  Terminal, 
  ExternalLink,
  Monitor,
  Settings,
  BarChart3,
  Clock,
  Cpu,
  HardDrive,
  Network,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { ContainerInfo } from '@/types';
import { formatDate } from '@/utils';
import { toast } from 'react-hot-toast';

interface ContainerManagerProps {
  projectId: string;
  containers: ContainerInfo[];
  onContainerChange: (containers: ContainerInfo[]) => void;
}

const statusColors = {
  running: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  stopped: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
  building: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
};

export function ContainerManager({ projectId, containers, onContainerChange }: ContainerManagerProps) {
  const [selectedContainer, setSelectedContainer] = useState<ContainerInfo | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [logsModalOpen, setLogsModalOpen] = useState(false);
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const handleAction = async (containerId: string, action: string) => {
    setLoading(prev => ({ ...prev, [containerId]: true }));
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const updatedContainers = containers.map(container => {
        if (container.id === containerId) {
          let newStatus: ContainerInfo['status'] = container.status;
          
          switch (action) {
            case 'start':
              newStatus = 'running';
              break;
            case 'stop':
              newStatus = 'stopped';
              break;
            case 'restart':
              newStatus = 'running';
              break;
            case 'rebuild':
              newStatus = 'building';
              // Simulate build completion
              setTimeout(() => {
                handleAction(containerId, 'build_complete');
              }, 5000);
              break;
            case 'build_complete':
              newStatus = 'running';
              break;
          }
          
          return { ...container, status: newStatus };
        }
        return container;
      });
      
      onContainerChange(updatedContainers);
      toast.success(`Container ${action}ed successfully`);
    } catch (error) {
      toast.error(`Failed to ${action} container`);
    } finally {
      setLoading(prev => ({ ...prev, [containerId]: false }));
    }
  };

  const deleteContainer = async (containerId: string) => {
    if (!confirm('Are you sure you want to delete this container? This action cannot be undone.')) {
      return;
    }
    
    setLoading(prev => ({ ...prev, [containerId]: true }));
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const updatedContainers = containers.filter(container => container.id !== containerId);
      onContainerChange(updatedContainers);
      toast.success('Container deleted successfully');
    } catch (error) {
      toast.error('Failed to delete container');
    } finally {
      setLoading(prev => ({ ...prev, [containerId]: false }));
    }
  };

  const viewLogs = async (container: ContainerInfo) => {
    setSelectedContainer(container);
    setLogsModalOpen(true);
    
    // Simulate fetching logs
    const mockLogs = [
      `[${new Date().toISOString()}] Starting container ${container.id}`,
      `[${new Date().toISOString()}] Loading image: ${container.image}`,
      `[${new Date().toISOString()}] Container started successfully`,
      `[${new Date().toISOString()}] Listening on port ${container.ports[0] || 3000}`,
      `[${new Date().toISOString()}] Application ready to serve requests`,
      `[${new Date().toISOString()}] Health check passed`,
    ];
    
    setLogs(mockLogs);
  };

  const openPreview = (container: ContainerInfo) => {
    if (container.status === 'running' && container.ports.length > 0) {
      const port = container.ports[0];
      const url = `http://localhost:${port}`;
      window.open(url, '_blank');
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Container className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Docker Containers</h3>
          <Badge variant="secondary">{containers.length}</Badge>
        </div>
      </div>

      {containers.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Container className="w-8 h-8 text-muted-foreground" />
          </div>
          <h4 className="text-lg font-medium mb-2">No Containers Yet</h4>
          <p className="text-muted-foreground mb-6">
            Containers will be automatically created when you deploy your project
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {containers.map((container) => (
            <motion.div
              key={container.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-border rounded-lg p-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold">Project Container</h4>
                    <Badge className={statusColors[container.status]}>
                      {container.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Image: {container.image}</p>
                  <p className="text-xs text-muted-foreground font-mono">{container.id}</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  {container.status === 'stopped' && (
                    <Button
                      size="sm"
                      onClick={() => handleAction(container.id, 'start')}
                      disabled={loading[container.id]}
                    >
                      <Play className="w-3 h-3 mr-1" />
                      Start
                    </Button>
                  )}
                  
                  {container.status === 'running' && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openPreview(container)}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Preview
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleAction(container.id, 'stop')}
                        disabled={loading[container.id]}
                      >
                        <Pause className="w-3 h-3 mr-1" />
                        Stop
                      </Button>
                    </>
                  )}
                  
                  {container.status === 'error' && (
                    <Button
                      size="sm"
                      onClick={() => handleAction(container.id, 'restart')}
                      disabled={loading[container.id]}
                    >
                      <RefreshCw className="w-3 h-3 mr-1" />
                      Restart
                    </Button>
                  )}
                  
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => viewLogs(container)}
                  >
                    <Terminal className="w-3 h-3" />
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteContainer(container.id)}
                    disabled={loading[container.id]}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              
              {/* Container Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2">
                  <Network className="w-4 h-4 text-blue-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Ports</p>
                    <p className="text-sm font-medium">
                      {container.ports.length > 0 ? container.ports.join(', ') : 'None'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Cpu className="w-4 h-4 text-green-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">CPU</p>
                    <p className="text-sm font-medium">
                      {container.status === 'running' ? '15%' : '0%'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <HardDrive className="w-4 h-4 text-purple-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Memory</p>
                    <p className="text-sm font-medium">
                      {container.status === 'running' ? '128MB' : '0MB'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Created</p>
                    <p className="text-sm font-medium">{formatDate(container.created_at)}</p>
                  </div>
                </div>
              </div>
              
              {/* Environment Variables */}
              {Object.keys(container.environment).length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium mb-2">Environment Variables:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {Object.entries(container.environment).map(([key, value]) => (
                      <div key={key} className="text-xs bg-muted/50 p-2 rounded">
                        <span className="font-mono font-medium">{key}</span>
                        <span className="text-muted-foreground"> = </span>
                        <span className="font-mono">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Running Info */}
              {container.status === 'running' && container.ports.length > 0 && (
                <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">
                        Container Running
                      </p>
                      <p className="text-xs text-green-700 dark:text-green-300">
                        Access your application at: http://localhost:{container.ports[0]}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openPreview(container)}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Open
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Logs Modal */}
      <Dialog open={logsModalOpen} onOpenChange={setLogsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Container Logs - {selectedContainer?.id}</DialogTitle>
          </DialogHeader>
          
          <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm h-96 overflow-y-auto">
            {logs.map((log, index) => (
              <div key={index} className="mb-1">
                {log}
              </div>
            ))}
            <div className="animate-pulse">_</div>
          </div>
          
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setLogsModalOpen(false)}>
              Close
            </Button>
            <Button onClick={() => setLogs([...logs, `[${new Date().toISOString()}] Refreshed logs`])}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}