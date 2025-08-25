'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  QrCode, 
  Copy, 
  ExternalLink, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  RefreshCw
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
import { PaymentCurrency, CryptoPayment } from '@/types';
import { PAYMENT_CURRENCIES } from '@/lib/constants';
import { copyToClipboard, shortenAddress } from '@/utils';
import { toast } from 'react-hot-toast';

interface CryptoPaymentProcessorProps {
  amount: number; // Amount in USD
  onPaymentComplete: (payment: CryptoPayment) => void;
  onPaymentCancel: () => void;
}

const CURRENCY_DETAILS = {
  Bitcoin: {
    symbol: 'BTC',
    network: 'Bitcoin',
    explorerUrl: 'https://blockstream.info/tx/',
    confirmationsRequired: 1,
    addressExample: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh'
  },
  Ethereum: {
    symbol: 'ETH',
    network: 'Ethereum',
    explorerUrl: 'https://etherscan.io/tx/',
    confirmationsRequired: 12,
    addressExample: '0x742d35Cc6634C0532925a3b8D0c9a0E8cc0a8c9f'
  },
  Dogecoin: {
    symbol: 'DOGE',
    network: 'Dogecoin',
    explorerUrl: 'https://dogechain.info/tx/',
    confirmationsRequired: 6,
    addressExample: 'DH5yaieqoZN36fDVciNyRueRGvGLR3mr7L'
  },
  Litecoin: {
    symbol: 'LTC',
    network: 'Litecoin',
    explorerUrl: 'https://blockchair.com/litecoin/transaction/',
    confirmationsRequired: 6,
    addressExample: 'ltc1qw508d6qejxtdg4y5r3zarvary0c5xw7kg39w9'
  },
  Monero: {
    symbol: 'XMR',
    network: 'Monero',
    explorerUrl: 'https://www.exploremonero.com/transaction/',
    confirmationsRequired: 10,
    addressExample: '4AdkPSjkEMGW2LS8sjYX4U6Kfq3HvBvRr3QDgqeZQ2E3YFy8xdBz...'
  },
  ZCash: {
    symbol: 'ZEC',
    network: 'ZCash',
    explorerUrl: 'https://explorer.zcha.in/transactions/',
    confirmationsRequired: 6,
    addressExample: 't1c9dC3hqL5yoGMK4rJBJqE8GJz1S1v8VJx'
  },
  BNB: {
    symbol: 'BNB',
    network: 'BNB Smart Chain',
    explorerUrl: 'https://bscscan.com/tx/',
    confirmationsRequired: 15,
    addressExample: '0x8ba1f109551bD432803012645Hac136c8C8e1a'
  },
  Solana: {
    symbol: 'SOL',
    network: 'Solana',
    explorerUrl: 'https://explorer.solana.com/tx/',
    confirmationsRequired: 1,
    addressExample: '7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj'
  }
};

// Mock crypto prices (in reality, fetch from API)
const CRYPTO_PRICES = {
  Bitcoin: 45000,
  Ethereum: 2800,
  Dogecoin: 0.08,
  Litecoin: 90,
  Monero: 155,
  ZCash: 25,
  BNB: 320,
  Solana: 95
};

export function CryptoPaymentProcessor({ 
  amount, 
  onPaymentComplete, 
  onPaymentCancel 
}: CryptoPaymentProcessorProps) {
  const [selectedCurrency, setSelectedCurrency] = useState<PaymentCurrency>('Bitcoin');
  const [paymentAddress, setPaymentAddress] = useState('');
  const [cryptoAmount, setCryptoAmount] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'waiting' | 'confirmed' | 'failed'>('pending');
  const [transactionHash, setTransactionHash] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(900); // 15 minutes
  const [qrModalOpen, setQrModalOpen] = useState(false);

  useEffect(() => {
    // Calculate crypto amount based on selected currency
    const price = CRYPTO_PRICES[selectedCurrency as keyof typeof CRYPTO_PRICES] || 1;
    setCryptoAmount(amount / price);
    
    // Generate mock payment address
    const details = CURRENCY_DETAILS[selectedCurrency as keyof typeof CURRENCY_DETAILS];
    if (details) {
      setPaymentAddress(details.addressExample);
    }
  }, [selectedCurrency, amount]);

  useEffect(() => {
    // Countdown timer
    if (paymentStatus === 'waiting' && timeRemaining > 0) {
      const timer = setTimeout(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining <= 0 && paymentStatus === 'waiting') {
      setPaymentStatus('failed');
      toast.error('Payment timeout. Please try again.');
    }
  }, [timeRemaining, paymentStatus]);

  const startPayment = () => {
    setPaymentStatus('waiting');
    setTimeRemaining(900);
    
    // Simulate payment detection after some time
    setTimeout(() => {
      const mockTxHash = '0x' + Math.random().toString(16).substr(2, 64);
      setTransactionHash(mockTxHash);
      setPaymentStatus('confirmed');
      
      const payment: CryptoPayment = {
        currency: selectedCurrency,
        wallet_address: paymentAddress,
        amount: cryptoAmount,
        transaction_hash: mockTxHash,
        confirmed: true,
        created_at: new Date().toISOString()
      };
      
      onPaymentComplete(payment);
      toast.success('Payment confirmed!');
    }, 15000); // Simulate 15 second payment detection
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCopyAddress = async () => {
    const success = await copyToClipboard(paymentAddress);
    if (success) {
      toast.success('Address copied to clipboard');
    } else {
      toast.error('Failed to copy address');
    }
  };

  const openExplorer = () => {
    if (transactionHash) {
      const details = CURRENCY_DETAILS[selectedCurrency as keyof typeof CURRENCY_DETAILS];
      if (details) {
        window.open(details.explorerUrl + transactionHash, '_blank');
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {paymentStatus === 'pending' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">Choose Cryptocurrency</h3>
            <p className="text-muted-foreground">
              Pay ${amount} USD with your preferred cryptocurrency
            </p>
          </div>
          
          {/* Currency Selection */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.keys(CURRENCY_DETAILS).map((currency) => {
              const details = CURRENCY_DETAILS[currency as keyof typeof CURRENCY_DETAILS];
              const price = CRYPTO_PRICES[currency as keyof typeof CRYPTO_PRICES];
              const amount_needed = amount / price;
              
              return (
                <button
                  key={currency}
                  onClick={() => setSelectedCurrency(currency as PaymentCurrency)}
                  className={`p-4 border rounded-lg text-left transition-all ${
                    selectedCurrency === currency
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="font-semibold">{details.symbol}</div>
                  <div className="text-sm text-muted-foreground">{currency}</div>
                  <div className="text-xs text-primary font-medium">
                    {amount_needed.toFixed(8)}
                  </div>
                </button>
              );
            })}
          </div>
          
          {/* Selected Currency Details */}
          {selectedCurrency && (
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Payment Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Currency:</span>
                      <span>{selectedCurrency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Network:</span>
                      <span>{CURRENCY_DETAILS[selectedCurrency as keyof typeof CURRENCY_DETAILS]?.network}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Amount (USD):</span>
                      <span>${amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Amount ({CURRENCY_DETAILS[selectedCurrency as keyof typeof CURRENCY_DETAILS]?.symbol}):</span>
                      <span className="font-mono">{cryptoAmount.toFixed(8)}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3">Important Notes</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Send exact amount to avoid delays</li>
                    <li>• Payment expires in 15 minutes</li>
                    <li>• Confirmations required: {CURRENCY_DETAILS[selectedCurrency as keyof typeof CURRENCY_DETAILS]?.confirmationsRequired}</li>
                    <li>• Use the correct network only</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <Button variant="outline" onClick={onPaymentCancel}>
                  Cancel
                </Button>
                <Button onClick={startPayment}>
                  Proceed to Payment
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {paymentStatus === 'waiting' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Waiting for Payment</h3>
            <p className="text-muted-foreground">
              Send exactly {cryptoAmount.toFixed(8)} {CURRENCY_DETAILS[selectedCurrency as keyof typeof CURRENCY_DETAILS]?.symbol} to the address below
            </p>
            <div className="text-lg font-semibold text-red-600 mt-2">
              Time remaining: {formatTime(timeRemaining)}
            </div>
          </div>
          
          {/* Payment Address */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-center mb-4">
              <Label>Send {CURRENCY_DETAILS[selectedCurrency as keyof typeof CURRENCY_DETAILS]?.symbol} to this address:</Label>
              <div className="mt-2 p-4 bg-muted/50 rounded-lg break-all font-mono text-sm">
                {paymentAddress}
              </div>
              <div className="flex justify-center space-x-2 mt-3">
                <Button size="sm" variant="outline" onClick={handleCopyAddress}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Address
                </Button>
                <Button size="sm" variant="outline" onClick={() => setQrModalOpen(true)}>
                  <QrCode className="w-4 h-4 mr-2" />
                  QR Code
                </Button>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-lg font-semibold mb-1">
                Amount: {cryptoAmount.toFixed(8)} {CURRENCY_DETAILS[selectedCurrency as keyof typeof CURRENCY_DETAILS]?.symbol}
              </p>
              <p className="text-muted-foreground text-sm">
                ≈ ${amount} USD
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-muted-foreground text-sm mb-4">
              We'll automatically detect your payment. This usually takes a few seconds.
            </p>
            <Button variant="outline" onClick={onPaymentCancel}>
              Cancel Payment
            </Button>
          </div>
        </motion.div>
      )}

      {paymentStatus === 'confirmed' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6"
        >
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-2">Payment Confirmed!</h3>
            <p className="text-muted-foreground">
              Your payment has been successfully processed
            </p>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transaction Hash:</span>
                <div className="flex items-center space-x-2">
                  <span className="font-mono">{shortenAddress(transactionHash, 8, 8)}</span>
                  <Button size="sm" variant="ghost" onClick={openExplorer}>
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount:</span>
                <span>{cryptoAmount.toFixed(8)} {CURRENCY_DETAILS[selectedCurrency as keyof typeof CURRENCY_DETAILS]?.symbol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Value:</span>
                <span>${amount} USD</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {paymentStatus === 'failed' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6"
        >
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-2">Payment Failed</h3>
            <p className="text-muted-foreground">
              The payment session has expired or failed
            </p>
          </div>
          
          <div className="flex justify-center space-x-3">
            <Button variant="outline" onClick={onPaymentCancel}>
              Cancel
            </Button>
            <Button onClick={() => setPaymentStatus('pending')}>
              Try Again
            </Button>
          </div>
        </motion.div>
      )}

      {/* QR Code Modal */}
      <Dialog open={qrModalOpen} onOpenChange={setQrModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Payment QR Code</DialogTitle>
          </DialogHeader>
          
          <div className="text-center space-y-4">
            <div className="w-48 h-48 bg-muted mx-auto rounded-lg flex items-center justify-center">
              <QrCode className="w-16 h-16 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">
              Scan this QR code with your {selectedCurrency} wallet
            </p>
            <div className="text-xs font-mono break-all p-2 bg-muted/50 rounded">
              {paymentAddress}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}