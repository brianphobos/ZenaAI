'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  Globe, 
  Settings, 
  Monitor, 
  Smartphone,
  ExternalLink,
  Copy,
  CheckCircle,
  AlertCircle,
  Clock,
  Zap,
  Server,
  Cloud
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
import { Project } from '@/types';
import { copyToClipboard } from '@/utils';
import { toast } from 'react-hot-toast';

interface DeploymentManagerProps {
  project: Project;
  onProjectUpdate: (project: Project) => void;
}

const deploymentOptions = [
  {
    id: 'container',
    name: 'Container Deployment',
    description: 'Deploy using Docker containers for quick previews',
    icon: Server,
    features: ['Fast deployment', 'Easy scaling', 'Isolated environment'],
    type: 'preview'
  },
  {
    id: 'icp',
    name: 'ICP Canister',
    description: 'Deploy to Internet Computer for decentralized hosting',
    icon: Cloud,
    features: ['Fully decentralized', 'Censorship resistant', 'Global CDN'],
    type: 'production'
  },
  {
    id: 'hybrid',
    name: 'Hybrid Deployment',
    description: 'Combine containers and canisters for optimal performance',
    icon: Zap,
    features: ['Best performance', 'Redundancy', 'Flexible scaling'],
    type: 'enterprise'
  }
];

export function DeploymentManager({ project, onProjectUpdate }: DeploymentManagerProps) {
  const [selectedOption, setSelectedOption] = useState('container');
  const [customDomain, setCustomDomain] = useState('');
  const [deploying, setDeploying] = useState(false);
  const [deploymentLogs, setDeploymentLogs] = useState<string[]>([]);
  const [showLogs, setShowLogs] = useState(false);

  const handleDeploy = async () => {
    setDeploying(true);
    setShowLogs(true);
    setDeploymentLogs([]);

    const logs = [
      'Initializing deployment...',
      'Building application...',
      'Optimizing assets...',
      'Setting up environment...',
      selectedOption === 'icp' ? 'Creating ICP canister...' : 'Starting container...',
      selectedOption === 'icp' ? 'Deploying to Internet Computer...' : 'Deploying to container registry...',
      'Configuring networking...',
      'Running health checks...',
      'Deployment completed successfully!'
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setDeploymentLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${logs[i]}`]);
    }

    // Update project with deployment info
    const deploymentUrl = selectedOption === 'icp' 
      ? `https://${project.id}.ic0.app`
      : `https://${project.id}.containers.zena-ai.com`;

    const updatedProject: Project = {
      ...project,
      deployment_status: 'deployed',
      live_url: deploymentUrl,
      preview_url: deploymentUrl,
      updated_at: new Date().toISOString()
    };

    onProjectUpdate(updatedProject);
    setDeploying(false);
    toast.success('Deployment completed successfully!');
  };

  const handleCopyUrl = async (url: string) => {
    const success = await copyToClipboard(url);
    if (success) {
      toast.success('URL copied to clipboard');
    } else {
      toast.error('Failed to copy URL');
    }
  };

  const getStatusIcon = () => {
    switch (project.deployment_status) {
      case 'deployed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'building':
        return <Clock className="w-5 h-5 text-yellow-500 animate-spin" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Globe className="w-5 h-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Rocket className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Deployment & Hosting</h3>
          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <Badge variant={
              project.deployment_status === 'deployed' ? 'default' :
              project.deployment_status === 'building' ? 'secondary' :
              project.deployment_status === 'failed' ? 'destructive' : 'outline'
            }>
              {project.deployment_status || 'Not Deployed'}
            </Badge>
          </div>
        </div>
      </div>

      {/* Current Deployment Status */}
      {project.deployment_status === 'deployed' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-green-800 dark:text-green-200">
                🎉 Your project is live!
              </h4>
              <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                Your application is deployed and accessible worldwide
              </p>
            </div>
            <div className="flex items-center space-x-2">
              {project.live_url && (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopyUrl(project.live_url!)}
                  >
                    <Copy className="w-3 h-3 mr-1" />
                    Copy URL
                  </Button>
                  <Button size="sm" asChild>
                    <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Visit Site
                    </a>
                  </Button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Deployment Options */}
      {project.deployment_status !== 'deployed' && (
        <div className="space-y-6">
          <div>
            <h4 className="font-medium mb-4">Choose Deployment Type</h4>
            <div className="grid gap-4">
              {deploymentOptions.map((option) => (
                <motion.button
                  key={option.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedOption(option.id)}
                  className={`p-4 border rounded-lg text-left transition-all ${
                    selectedOption === option.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <option.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h5 className="font-semibold">{option.name}</h5>
                        <Badge variant="outline" className="text-xs">
                          {option.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {option.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {option.features.map((feature, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Custom Domain */}
          <div>
            <Label htmlFor="custom-domain">Custom Domain (Optional)</Label>
            <div className="flex space-x-2 mt-1">
              <Input
                id="custom-domain"
                value={customDomain}
                onChange={(e) => setCustomDomain(e.target.value)}
                placeholder="my-app.com"
              />
              <Button variant="outline">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Add your own domain or use our generated URL
            </p>
          </div>

          {/* Deploy Button */}
          <div className="flex justify-end">
            <Button onClick={handleDeploy} disabled={deploying} size="lg">
              {deploying ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Deploying...
                </>
              ) : (
                <>
                  <Rocket className="w-4 h-4 mr-2" />
                  Deploy Now
                </>
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Mobile Preview */}
      {project.live_url && (
        <div className="mt-6 p-4 border border-border rounded-lg">
          <h4 className="font-medium mb-3">Preview</h4>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Monitor className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">Desktop</span>
            </div>
            <div className="flex items-center space-x-2">
              <Smartphone className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">Mobile</span>
            </div>
            <div className="flex-1"></div>
            <Button size="sm" variant="outline">
              <ExternalLink className="w-3 h-3 mr-1" />
              Open Preview
            </Button>
          </div>
        </div>
      )}

      {/* Deployment Logs Modal */}
      <Dialog open={showLogs} onOpenChange={setShowLogs}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Deployment Logs</DialogTitle>
          </DialogHeader>
          
          <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm h-96 overflow-y-auto">
            {deploymentLogs.map((log, index) => (
              <div key={index} className="mb-1">
                {log}
              </div>
            ))}
            {deploying && <div className="animate-pulse">▊</div>}
          </div>
          
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => setShowLogs(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}