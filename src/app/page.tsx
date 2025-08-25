'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Rocket, 
  Coins, 
  Shield, 
  Zap, 
  Globe,
  Github,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthModal } from '@/components/auth/auth-modal';
import { SUPPORTED_BLOCKCHAINS } from '@/lib/constants';

const features = [
  {
    icon: Code2,
    title: 'AI-Powered Development',
    description: 'Build applications with intelligent code generation and suggestions'
  },
  {
    icon: Coins,
    title: 'Multi-Blockchain Support',
    description: 'Deploy on 21+ blockchains including BNB, Solana, Cardano, and more'
  },
  {
    icon: Rocket,
    title: 'Instant Deployment',
    description: 'Launch your projects with one-click deployment to containers and canisters'
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Built-in security best practices and audit-ready code generation'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized containers and edge deployment for maximum performance'
  },
  {
    icon: Globe,
    title: 'Global Infrastructure',
    description: 'Deploy to ICP canisters and traditional hosting worldwide'
  }
];

const pricing = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    features: [
      '3 projects',
      '1 container',
      '512MB memory',
      'Basic blockchain support',
      'Community support'
    ],
    cta: 'Get Started',
    highlighted: false
  },
  {
    name: 'Premium',
    price: '$20',
    period: '/month',
    features: [
      '50 projects',
      '10 containers',
      '2GB memory per container',
      'All blockchains supported',
      'Priority support',
      'Advanced AI features',
      'Crypto payment integration',
      'Custom domains'
    ],
    cta: 'Start Premium',
    highlighted: true
  }
];

export default function HomePage() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const router = useRouter();

  const handleGetStarted = () => {
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">ZenaAI</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={handleGetStarted}>
              Sign In
            </Button>
            <Button onClick={handleGetStarted}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Build <span className="gradient-text">Crypto Applications</span><br />
              Across Multiple Blockchains
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              The ultimate platform for building, deploying, and monetizing crypto applications 
              with AI assistance across {SUPPORTED_BLOCKCHAINS.length}+ blockchains.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={handleGetStarted} className="text-lg px-8 py-4">
                <Github className="w-5 h-5 mr-2" />
                Start with GitHub
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-4">
                View Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to Build
            </h2>
            <p className="text-xl text-muted-foreground">
              From idea to deployment in minutes, not months
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="blockchain-card text-center"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blockchain Support */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Deploy Across {SUPPORTED_BLOCKCHAINS.length}+ Blockchains
          </h2>
          <p className="text-xl text-muted-foreground mb-12">
            Choose from the most popular and emerging blockchain networks
          </p>
          
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-7 gap-4">
            {SUPPORTED_BLOCKCHAINS.slice(0, 14).map((blockchain) => (
              <motion.div
                key={blockchain}
                whileHover={{ scale: 1.05 }}
                className="p-4 border border-border rounded-lg hover:shadow-md transition-all"
              >
                <div className="text-sm font-medium">{blockchain}</div>
              </motion.div>
            ))}
            <div className="p-4 border border-border rounded-lg flex items-center justify-center">
              <span className="text-sm text-muted-foreground">+{SUPPORTED_BLOCKCHAINS.length - 14} more</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground">
              Start free, upgrade when you need more power
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pricing.map((plan) => (
              <motion.div
                key={plan.name}
                whileHover={{ scale: 1.02 }}
                className={`p-8 rounded-lg border ${
                  plan.highlighted 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border bg-card'
                }`}
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold">
                    {plan.price}<span className="text-lg text-muted-foreground">{plan.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className="w-full" 
                  variant={plan.highlighted ? 'default' : 'outline'}
                  onClick={handleGetStarted}
                >
                  {plan.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Build the Future?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of developers building on ZenaAI
            </p>
            <Button size="lg" onClick={handleGetStarted} className="text-lg px-8 py-4">
              Start Building Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2024 ZenaAI. All rights reserved.</p>
        </div>
      </footer>

      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
      />
    </div>
  );
}