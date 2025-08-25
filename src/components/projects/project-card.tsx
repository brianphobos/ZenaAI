import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ExternalLink, 
  Settings, 
  Play, 
  Pause, 
  MoreVertical,
  Eye,
  Trash2,
  GitBranch
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Project } from '@/types';
import { BLOCKCHAIN_CONFIGS } from '@/lib/constants';
import { formatDate } from '@/utils';

interface ProjectCardProps {
  project: Project;
  onEdit?: (project: Project) => void;
  onDelete?: (projectId: string) => void;
}

const statusColors = {
  draft: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
  building: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  deployed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  failed: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
};

export function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  
  const blockchainConfig = BLOCKCHAIN_CONFIGS[project.blockchain];
  
  const handleAction = async (action: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <span className="text-sm font-bold text-primary">
              {blockchainConfig.symbol}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-lg">{project.name}</h3>
            <p className="text-sm text-muted-foreground">
              {blockchainConfig.name}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Badge className={statusColors[project.deployment_status]}>
            {project.deployment_status}
          </Badge>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit?.(project)}>
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </DropdownMenuItem>
              {project.preview_url && (
                <DropdownMenuItem>
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </DropdownMenuItem>
              )}
              {project.repository_url && (
                <DropdownMenuItem>
                  <GitBranch className="w-4 h-4 mr-2" />
                  Repository
                </DropdownMenuItem>
              )}
              <DropdownMenuItem 
                className="text-destructive"
                onClick={() => onDelete?.(project.id)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      
      {project.description && (
        <p className="text-muted-foreground mb-4 line-clamp-2">
          {project.description}
        </p>
      )}
      
      {project.token_name && (
        <div className="flex items-center space-x-4 mb-4 p-3 bg-muted/50 rounded-lg">
          <div>
            <p className="text-sm font-medium">Token</p>
            <p className="text-xs text-muted-foreground">
              {project.token_name} ({project.token_symbol})
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">Backend</p>
            <p className="text-xs text-muted-foreground capitalize">
              {project.backend_type}
            </p>
          </div>
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <div className="text-xs text-muted-foreground">
          Updated {formatDate(project.updated_at)}
        </div>
        
        <div className="flex items-center space-x-2">
          {project.deployment_status === 'deployed' && (
            <>
              {project.preview_url && (
                <Button size="sm" variant="outline">
                  <Eye className="w-4 h-4 mr-1" />
                  Preview
                </Button>
              )}
              {project.live_url && (
                <Button size="sm">
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Live
                </Button>
              )}
            </>
          )}
          
          {project.deployment_status === 'draft' && (
            <Button 
              size="sm" 
              onClick={() => handleAction('deploy')}
              disabled={isLoading}
            >
              <Play className="w-4 h-4 mr-1" />
              Deploy
            </Button>
          )}
          
          {project.deployment_status === 'building' && (
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleAction('stop')}
              disabled={isLoading}
            >
              <Pause className="w-4 h-4 mr-1" />
              Stop
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}