'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Project, SupportedBlockchain } from '@/types';
import { SUPPORTED_BLOCKCHAINS, BLOCKCHAIN_CONFIGS } from '@/lib/constants';
import { generateProjectId, validateTokenSymbol, validateTokenName } from '@/utils';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProjectCreated: (project: Project) => void;
}

interface FormData {
  name: string;
  description: string;
  blockchain: SupportedBlockchain;
  tokenName: string;
  tokenSymbol: string;
  backendType: 'supabase' | 'icp' | 'hybrid';
}

const initialFormData: FormData = {
  name: '',
  description: '',
  blockchain: 'BNB',
  tokenName: '',
  tokenSymbol: '',
  backendType: 'supabase'
};

export function CreateProjectModal({ isOpen, onClose, onProjectCreated }: CreateProjectModalProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateStep1 = () => {
    const newErrors: Partial<FormData> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Project name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Partial<FormData> = {};
    
    if (formData.tokenName && !validateTokenName(formData.tokenName)) {
      newErrors.tokenName = 'Token name must be 2-50 characters, alphanumeric and spaces only';
    }
    
    if (formData.tokenSymbol && !validateTokenSymbol(formData.tokenSymbol)) {
      newErrors.tokenSymbol = 'Token symbol must be 2-10 uppercase letters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;
    
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newProject: Project = {
        id: generateProjectId(),
        user_id: 'user-id', // Would come from session
        name: formData.name,
        description: formData.description || undefined,
        blockchain: formData.blockchain,
        token_name: formData.tokenName || undefined,
        token_symbol: formData.tokenSymbol || undefined,
        deployment_status: 'draft',
        backend_type: formData.backendType,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      
      onProjectCreated(newProject);
      toast.success('Project created successfully!');
      handleClose();
    } catch (error) {
      toast.error('Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData(initialFormData);
    setStep(1);
    setErrors({});
    onClose();
  };

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Project</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Step indicators */}
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${step >= stepNumber 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                  }
                `}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`
                    w-12 h-0.5 mx-2
                    ${step > stepNumber ? 'bg-primary' : 'bg-muted'}
                  `} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Basic Information */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div>
                <Label htmlFor="name">Project Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  placeholder="My Crypto App"
                  error={errors.name}
                />
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateFormData('description', e.target.value)}
                  placeholder="Describe your project..."
                  rows={3}
                />
              </div>
            </motion.div>
          )}

          {/* Step 2: Blockchain & Token */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div>
                <Label htmlFor="blockchain">Blockchain *</Label>
                <select
                  id="blockchain"
                  value={formData.blockchain}
                  onChange={(e) => updateFormData('blockchain', e.target.value as SupportedBlockchain)}
                  className="input-field"
                >
                  {SUPPORTED_BLOCKCHAINS.map((blockchain) => (
                    <option key={blockchain} value={blockchain}>
                      {BLOCKCHAIN_CONFIGS[blockchain].name} ({blockchain})
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="tokenName">Token Name (Optional)</Label>
                  <Input
                    id="tokenName"
                    value={formData.tokenName}
                    onChange={(e) => updateFormData('tokenName', e.target.value)}
                    placeholder="My Token"
                    error={errors.tokenName}
                  />
                </div>
                
                <div>
                  <Label htmlFor="tokenSymbol">Token Symbol (Optional)</Label>
                  <Input
                    id="tokenSymbol"
                    value={formData.tokenSymbol}
                    onChange={(e) => updateFormData('tokenSymbol', e.target.value.toUpperCase())}
                    placeholder="MTK"
                    error={errors.tokenSymbol}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Backend Configuration */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div>
                <Label>Backend Type *</Label>
                <div className="grid grid-cols-1 gap-3 mt-2">
                  {[
                    { value: 'supabase', label: 'Supabase', description: 'Traditional database with real-time features' },
                    { value: 'icp', label: 'ICP Canisters', description: 'Fully decentralized on Internet Computer' },
                    { value: 'hybrid', label: 'Hybrid', description: 'Best of both worlds' }
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`
                        p-4 border rounded-lg cursor-pointer transition-colors
                        ${formData.backendType === option.value 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:bg-accent'
                        }
                      `}
                    >
                      <input
                        type="radio"
                        name="backendType"
                        value={option.value}
                        checked={formData.backendType === option.value}
                        onChange={(e) => updateFormData('backendType', e.target.value as 'supabase' | 'icp' | 'hybrid')}
                        className="sr-only"
                      />
                      <div className="font-medium">{option.label}</div>
                      <div className="text-sm text-muted-foreground">{option.description}</div>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Actions */}
          <div className="flex justify-between pt-4">
            <Button 
              variant="outline" 
              onClick={step === 1 ? handleClose : handleBack}
            >
              {step === 1 ? 'Cancel' : 'Back'}
            </Button>
            
            {step < 3 ? (
              <Button onClick={handleNext}>
                Next
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={loading}>
                {loading ? 'Creating...' : 'Create Project'}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}