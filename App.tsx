import React, { useState, useMemo } from 'react';
import { COIN_PACKAGES, TikTokIcon, InfoIcon, VisaIcon, MastercardIcon, PaypalIcon, CoinIcon } from './constants';
import CoinPackageCard from './components/CoinPackageCard';
import type { CoinPackage } from './types';
import PaymentProcessingModal from './components/PaymentProcessingModal';
import OrderSummaryModal from './components/OrderSummaryModal';
import PaymentCompletedModal from './components/PaymentCompletedModal';

function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<number | null>(null);
  const [username, setUsername] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isOrderSummaryOpen, setIsOrderSummaryOpen] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [isPaymentCompleted, setIsPaymentCompleted] = useState(false);
  const [coinBalance, setCoinBalance] = useState(92538280);

  const handleSelectPackage = (id: number) => {
    const selectedPackageInfo = COIN_PACKAGES.find(p => p.id === id);
    if (selectedPackageInfo && !selectedPackageInfo.isCustom) {
      setCustomAmount('');
    }
    setSelectedPackageId(id);
  };

  const handleCustomAmountChange = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    const customPackage = COIN_PACKAGES.find(p => p.isCustom);

    if (customPackage && selectedPackageId !== customPackage.id) {
        handleSelectPackage(customPackage.id);
    }
    
    setCustomAmount(numericValue.slice(0, 7)); // Limit to 7 digits (max 2,500,000)
  };

  const { total, coins } = useMemo(() => {
     const selected = COIN_PACKAGES.find(p => p.id === selectedPackageId);
     if (!selected) return { total: '0.00', coins: 0 };

     if (selected.isCustom) {
       const amount = parseInt(customAmount, 10);
       if (!isNaN(amount) && amount > 0) {
         // Using a simplified price ratio of 70 coins per dollar for calculation
         const price = amount / 70;
         return { total: price.toFixed(2), coins: amount };
       }
       return { total: '0.00', coins: 0 };
     }

     return { total: selected.price.toFixed(2), coins: selected.coins };
  }, [selectedPackageId, customAmount]);

  const isButtonDisabled = useMemo(() => {
    if (!selectedPackageId) return true;
    
    const selected = COIN_PACKAGES.find(p => p.id === selectedPackageId);
    if (selected?.isCustom) {
        const amount = parseInt(customAmount, 10);
        return isNaN(amount) || amount < 30 || amount > 2500000;
    }
    
    return false;
  }, [selectedPackageId, customAmount]);

  const handleRecharge = () => {
    setIsProcessing(true);
  };

  const handleProcessingClose = () => {
    setIsProcessing(false);
    setIsOrderSummaryOpen(true);
  }

  const handleSummaryClose = () => {
    setIsOrderSummaryOpen(false);
    // Reset state after purchase flow is cancelled
    setSelectedPackageId(null);
    setCustomAmount('');
  }
  
  const handlePay = () => {
    setIsPaying(true);
    setTimeout(() => {
      setCoinBalance(prevBalance => prevBalance + coins);
      setIsPaying(false);
      setIsOrderSummaryOpen(false);
      setIsPaymentCompleted(true);
    }, 2000);
  };
  
  const handleCompletionClose = () => {
    setIsPaymentCompleted(false);
    // Reset state after purchase flow is complete
    setSelectedPackageId(null);
    setCustomAmount('');
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center font-sans bg-gray-800">
        <div className="w-[375px] h-[812px] bg-white shadow-2xl rounded-[40px] overflow-hidden flex flex-col border-4 border-black">
          
          {/* Main scrollable content */}
          <main className="flex-1 overflow-y-auto p-6 space-y-5">
              <header className="text-center">
                  <h1 className="text-2xl font-bold text-gray-800">Get Coins</h1>
              </header>
              
              <div className="w-full h-px bg-gray-200"></div>

              <section>
                  <div className="bg-gray-100 rounded-lg p-3 flex items-center space-x-4">
                      <TikTokIcon />
                      <div>
                      <p className="font-semibold text-gray-800">TikToker</p>
                      <div className="flex items-center space-x-1">
                          <CoinIcon className="h-5 w-5" />
                          <p className="text-sm text-gray-600">{coinBalance.toLocaleString('en-US')}</p>
                      </div>
                      </div>
                  </div>
              </section>

              <section>
                  <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="@username"
                      aria-label="Username"
                      className="w-full bg-gray-100 rounded-lg p-3 text-gray-800 placeholder-gray-400 focus:outline-none transition-shadow"
                  />
              </section>

              <section className="space-y-3">
                  <div className="flex items-center space-x-2">
                      <h2 className="font-semibold text-gray-800">Recharge:</h2>
                      <InfoIcon className="text-gray-400" />
                  </div>
                  <p className="text-red-500 text-xs font-semibold">
                      Save around 25% with a lower third-party service fee
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                      {COIN_PACKAGES.map((pkg: CoinPackage) => (
                      <CoinPackageCard
                          key={pkg.id}
                          packageInfo={pkg}
                          isSelected={selectedPackageId === pkg.id}
                          onSelect={handleSelectPackage}
                          {...(pkg.isCustom && { 
                              customAmount: customAmount, 
                              onCustomAmountChange: handleCustomAmountChange 
                          })}
                      />
                      ))}
                  </div>
              </section>
          </main>
          
          {/* Fixed footer */}
          <footer className="p-6 bg-white shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)]">
              <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span>Payment method</span>
                      <VisaIcon />
                      <MastercardIcon />
                      <PaypalIcon />
                  </div>
                  <div className="text-sm">
                      <span className="text-gray-500">Total: </span>
                      <span className="font-bold text-gray-800">${'US'} {total}</span>
                  </div>
              </div>

              <button
              className="w-full bg-pink-600 text-white font-bold py-3 rounded-lg hover:bg-pink-700 transition-colors disabled:bg-pink-300 disabled:cursor-not-allowed"
              disabled={isButtonDisabled}
              onClick={handleRecharge}
              >
              Recharge
              </button>
          </footer>
        </div>
      </div>
      <PaymentProcessingModal 
        isOpen={isProcessing}
        onClose={handleProcessingClose}
      />
      <OrderSummaryModal
        isOpen={isOrderSummaryOpen}
        onClose={handleSummaryClose}
        onPay={handlePay}
        isPaying={isPaying}
        username={username || "Account"}
        coins={coins}
        total={total}
      />
      <PaymentCompletedModal
        isOpen={isPaymentCompleted}
        onClose={handleCompletionClose}
        coins={coins}
      />
    </>
  );
}

export default App;
