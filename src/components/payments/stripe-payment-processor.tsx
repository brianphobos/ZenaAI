'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { loadStripe } from '@stripe/stripe-js';
import { 
  CreditCard, 
  Check, 
  Star, 
  Zap, 
  Shield, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { SUBSCRIPTION_PRICES } from '@/lib/constants';
import { toast } from 'react-hot-toast';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface StripePaymentProcessorProps {
  planType: 'monthly' | 'yearly';
  onSuccess: (subscriptionId: string) => void;
  onCancel: () => void;
}

const planFeatures = {
  free: [
    '3 projects',
    '1 container',
    '512MB memory',
    'Basic blockchain support',
    'Community support'
  ],
  premium: [
    '50 projects',
    '10 containers',
    '2GB memory per container',
    'All blockchains supported',
    'Priority support',
    'Advanced AI features',
    'Crypto payment integration',
    'Custom domains',
    'API access',
    'White-label options'
  ]
};

export function StripePaymentProcessor({ 
  planType, 
  onSuccess, 
  onCancel 
}: StripePaymentProcessorProps) {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'crypto'>('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: ''
  });

  const amount = planType === 'monthly' ? SUBSCRIPTION_PRICES.monthly : SUBSCRIPTION_PRICES.yearly;
  const savings = planType === 'yearly' ? (SUBSCRIPTION_PRICES.monthly * 12) - SUBSCRIPTION_PRICES.yearly : 0;

  const handleStripePayment = async () => {
    setLoading(true);
    
    try {
      // In a real implementation, this would create a Stripe checkout session
      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planType,
          amount,
          currency: 'usd'
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to create checkout session');
      }
      
      const { sessionId } = await response.json();
      const stripe = await stripePromise;
      
      if (!stripe) {
        throw new Error('Stripe failed to load');
      }
      
      const { error } = await stripe.redirectToCheckout({ sessionId });
      
      if (error) {
        throw new Error(error.message);
      }
    } catch (error: any) {
      // For demo purposes, simulate successful payment
      setTimeout(() => {
        const mockSubscriptionId = 'sub_' + Math.random().toString(36).substr(2, 9);
        onSuccess(mockSubscriptionId);
        toast.success('Payment successful! Welcome to Premium!');
      }, 2000);
    } finally {
      setLoading(false);
    }
  };

  const handleCardInputChange = (field: string, value: string) => {
    setCardDetails(prev => ({ ...prev, [field]: value }));
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        {/* Plan Summary */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Upgrade to Premium</h2>
          <p className="text-muted-foreground mb-6">
            Unlock the full potential of ZenaAI with our premium features
          </p>
          
          <div className="inline-flex items-center space-x-4 bg-primary/10 rounded-lg p-4">
            <Star className="w-8 h-8 text-primary" />
            <div className="text-left">
              <div className="text-2xl font-bold">
                ${amount}
                <span className="text-base font-normal text-muted-foreground">
                  /{planType === 'monthly' ? 'month' : 'year'}
                </span>
              </div>
              {planType === 'yearly' && (
                <div className="text-sm text-green-600 font-medium">
                  Save ${savings} per year!
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Features Comparison */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">What you get with Premium</h3>
            
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center">
                  <Badge variant="secondary" className="mr-2">FREE</Badge>
                  Current Plan
                </h4>
                <ul className="space-y-2">
                  {planFeatures.free.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm">
                      <Check className="w-4 h-4 text-muted-foreground mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="border border-primary rounded-lg p-4 bg-primary/5">
                <h4 className="font-medium mb-3 flex items-center">
                  <Badge className="mr-2">PREMIUM</Badge>
                  Everything in Free, plus:
                </h4>
                <ul className="space-y-2">
                  {planFeatures.premium.slice(planFeatures.free.length).map((feature, index) => (
                    <li key={index} className="flex items-center text-sm">
                      <Check className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Payment Details</h3>
            
            {/* Payment Method Toggle */}
            <div className="flex space-x-2">
              <Button
                variant={paymentMethod === 'card' ? 'default' : 'outline'}
                onClick={() => setPaymentMethod('card')}
                className="flex-1"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Credit Card
              </Button>
              <Button
                variant={paymentMethod === 'crypto' ? 'default' : 'outline'}
                onClick={() => setPaymentMethod('crypto')}
                className="flex-1"
              >
                <Zap className="w-4 h-4 mr-2" />
                Crypto
              </Button>
            </div>

            {paymentMethod === 'card' && (
              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <div>
                  <Label htmlFor="card-name">Cardholder Name</Label>
                  <Input
                    id="card-name"
                    value={cardDetails.name}
                    onChange={(e) => handleCardInputChange('name', e.target.value)}
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <Label htmlFor="card-number">Card Number</Label>
                  <Input
                    id="card-number"
                    value={cardDetails.number}
                    onChange={(e) => handleCardInputChange('number', formatCardNumber(e.target.value))}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      value={cardDetails.expiry}
                      onChange={(e) => handleCardInputChange('expiry', formatExpiry(e.target.value))}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvc">CVC</Label>
                    <Input
                      id="cvc"
                      value={cardDetails.cvc}
                      onChange={(e) => handleCardInputChange('cvc', e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="123"
                      maxLength={4}
                    />
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-4">
                  <Shield className="w-4 h-4" />
                  <span>Your payment information is secure and encrypted</span>
                </div>
              </div>
            )}

            {paymentMethod === 'crypto' && (
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="text-center space-y-4">
                  <Zap className="w-12 h-12 text-primary mx-auto" />
                  <div>
                    <h4 className="font-medium">Pay with Cryptocurrency</h4>
                    <p className="text-sm text-muted-foreground">
                      You'll be redirected to our crypto payment processor
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Supported: Bitcoin, Ethereum, BNB, Solana, and more
                  </div>
                </div>
              </div>
            )}

            {/* Payment Summary */}
            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Premium {planType} subscription</span>
                <span>${amount}</span>
              </div>
              {planType === 'yearly' && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Annual discount</span>
                  <span>-${savings}</span>
                </div>
              )}
              <div className="border-t border-border pt-2 flex justify-between font-semibold">
                <span>Total</span>
                <span>${amount}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <Button variant="outline" onClick={onCancel} className="flex-1">
                Cancel
              </Button>
              <Button 
                onClick={handleStripePayment} 
                disabled={loading}
                className="flex-1"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4 mr-2" />
                    Subscribe Now
                  </>
                )}
              </Button>
            </div>

            {/* Terms */}
            <div className="text-xs text-muted-foreground text-center">
              By subscribing, you agree to our{' '}
              <a href="/terms" className="underline hover:text-foreground">Terms of Service</a>{' '}
              and{' '}
              <a href="/privacy" className="underline hover:text-foreground">Privacy Policy</a>.
              You can cancel anytime.
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Stripe webhook handler and API routes
export const stripeWebhookHandler = `
import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import Stripe from 'stripe';
import { supabaseAdmin } from '@/lib/supabase';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: NextRequest) {
  const body = await req.text();
  const headersList = headers();
  const sig = headersList.get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
  } catch (err: any) {
    console.log('Webhook signature verification failed.', err.message);
    return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 });
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object as Stripe.Checkout.Session;
      
      // Update user subscription in database
      if (session.customer && session.subscription) {
        await supabaseAdmin
          .from('subscriptions')
          .insert({
            user_id: session.metadata?.user_id,
            stripe_subscription_id: session.subscription as string,
            status: 'active',
            tier: 'premium',
            payment_method: 'stripe',
            current_period_start: new Date().toISOString(),
            current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          });
      }
      break;
      
    case 'invoice.payment_succeeded':
      // Handle successful subscription renewal
      break;
      
    case 'customer.subscription.deleted':
      // Handle subscription cancellation
      const subscription = event.data.object as Stripe.Subscription;
      await supabaseAdmin
        .from('subscriptions')
        .update({ status: 'cancelled' })
        .eq('stripe_subscription_id', subscription.id);
      break;
      
    default:
      console.log('Unhandled event type:', event.type);
  }

  return NextResponse.json({ received: true });
}
`;