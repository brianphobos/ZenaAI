import { formatDate } from '@/utils';
import { 
  GitCommit, 
  Play, 
  Stop, 
  Upload, 
  DollarSign, 
  Settings,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'deploy' | 'build' | 'payment' | 'config' | 'error';
  message: string;
  timestamp: string;
  project?: string;
}

const activityIcons = {
  deploy: Play,
  build: GitCommit,
  payment: DollarSign,
  config: Settings,
  error: AlertCircle,
};

const activityColors = {
  deploy: 'text-green-600',
  build: 'text-blue-600',
  payment: 'text-purple-600',
  config: 'text-orange-600',
  error: 'text-red-600',
};

// Mock activity data
const mockActivities: ActivityItem[] = [
  {
    id: '1',
    type: 'deploy',
    message: 'Successfully deployed DeFi Trading Bot',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
    project: 'DeFi Trading Bot'
  },
  {
    id: '2',
    type: 'build',
    message: 'Started building NFT Marketplace',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    project: 'NFT Marketplace'
  },
  {
    id: '3',
    type: 'payment',
    message: 'Premium subscription activated',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
  },
  {
    id: '4',
    type: 'config',
    message: 'Updated Supabase configuration',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(), // 2 days ago
    project: 'Yield Farm'
  },
  {
    id: '5',
    type: 'error',
    message: 'Container failed to start',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    project: 'DeFi Trading Bot'
  }
];

export function RecentActivity() {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="space-y-4">
        {mockActivities.map((activity) => {
          const Icon = activityIcons[activity.type];
          const colorClass = activityColors[activity.type];
          
          return (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-800`}>
                <Icon className={`w-4 h-4 ${colorClass}`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {activity.message}
                </p>
                {activity.project && (
                  <p className="text-xs text-muted-foreground">
                    {activity.project}
                  </p>
                )}
                <div className="flex items-center mt-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3 mr-1" />
                  {formatDate(activity.timestamp)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 pt-4 border-t border-border">
        <button className="text-sm text-primary hover:text-primary/80 font-medium">
          View all activity →
        </button>
      </div>
    </div>
  );
}