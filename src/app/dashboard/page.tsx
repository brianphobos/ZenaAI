'use client';

import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  FolderOpen, 
  Zap, 
  TrendingUp, 
  Users, 
  DollarSign,
  Activity,
  Play,
  Pause,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProjectCard } from '@/components/projects/project-card';
import { CreateProjectModal } from '@/components/projects/create-project-modal';
import { StatsCard } from '@/components/dashboard/stats-card';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { Project } from '@/types';

export default function DashboardPage() {
  const { data: session } = useSession();
  const [projects, setProjects] = useState<Project[]>([]);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Mock data for demo
  useEffect(() => {
    const mockProjects: Project[] = [
      {
        id: '1',
        user_id: session?.user?.id || '',
        name: 'DeFi Trading Bot',
        description: 'Automated trading bot for multiple DEXs',
        blockchain: 'BNB',
        token_name: 'TradBot',
        token_symbol: 'TBOT',
        deployment_status: 'deployed',
        backend_type: 'hybrid',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        preview_url: 'https://preview.example.com',
        live_url: 'https://tradbot.example.com'
      },
      {
        id: '2',
        user_id: session?.user?.id || '',
        name: 'NFT Marketplace',
        description: 'Multi-chain NFT marketplace with staking',
        blockchain: 'Solana',
        token_name: 'MarketPlace',
        token_symbol: 'MRKT',
        deployment_status: 'building',
        backend_type: 'supabase',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '3',
        user_id: session?.user?.id || '',
        name: 'Yield Farm',
        description: 'Liquidity mining platform',
        blockchain: 'Arbitrum',
        deployment_status: 'draft',
        backend_type: 'icp',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
    
    setTimeout(() => {
      setProjects(mockProjects);
      setLoading(false);
    }, 1000);
  }, [session]);

  const stats = [
    {
      title: 'Total Projects',
      value: projects.length.toString(),
      icon: FolderOpen,
      description: '+2 from last month',
      trend: 'up'
    },
    {
      title: 'Active Containers',
      value: projects.filter(p => p.deployment_status === 'deployed').length.toString(),
      icon: Activity,
      description: '+1 this week',
      trend: 'up'
    },
    {
      title: 'Total Revenue',
      value: '$1,234',
      icon: DollarSign,
      description: '+12% from last month',
      trend: 'up'
    },
    {
      title: 'Active Users',
      value: '234',
      icon: Users,
      description: '+5% from last week',
      trend: 'up'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {session?.user?.name}! Here's what's happening with your projects.
          </p>
        </div>
        <Button onClick={() => setCreateModalOpen(true)} className="w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <StatsCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Projects Overview */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Projects */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">Recent Projects</h2>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
          
          {projects.length === 0 ? (
            <div className="border-2 border-dashed border-border rounded-lg p-12 text-center">
              <FolderOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first crypto application to get started
              </p>
              <Button onClick={() => setCreateModalOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              {projects.slice(0, 3).map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Recent Activity</h2>
          <RecentActivity />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="h-20 flex-col">
            <Plus className="w-6 h-6 mb-2" />
            New Project
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <Play className="w-6 h-6 mb-2" />
            Deploy Container
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <Zap className="w-6 h-6 mb-2" />
            Top Up Canister
          </Button>
          <Button variant="outline" className="h-20 flex-col">
            <Settings className="w-6 h-6 mb-2" />
            Settings
          </Button>
        </div>
      </div>

      <CreateProjectModal 
        isOpen={createModalOpen} 
        onClose={() => setCreateModalOpen(false)}
        onProjectCreated={(project) => {
          setProjects(prev => [project, ...prev]);
          setCreateModalOpen(false);
        }}
      />
    </div>
  );
}