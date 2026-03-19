'use client';

import { useState, useEffect } from 'react';
import { getDisclaimerSeen, setDisclaimerSeen } from '@/lib/storage';

export default function Disclaimer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const seen = getDisclaimerSeen();
    if (!seen) {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    setDisclaimerSeen();
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-warning/90 text-black px-4 py-3 flex items-start gap-3">
      <span className="text-xl">⚠️</span>
      <div className="flex-1">
        <p className="font-semibold text-sm">NOT VETERINARY ADVICE</p>
        <p className="text-xs mt-1">
          This app provides first-aid guidance only. Always seek professional veterinary care 
          for your pet. In emergencies, call your vet or emergency animal hospital immediately.
        </p>
      </div>
      <button 
        onClick={handleDismiss}
        className="text-lg leading-none opacity-70 hover:opacity-100"
      >
        ✕
      </button>
    </div>
  );
}
