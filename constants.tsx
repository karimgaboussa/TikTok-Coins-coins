import React from 'react';
import type { CoinPackage } from './types';

export const COIN_PACKAGES: CoinPackage[] = [
  { id: 1, coins: 20, price: 0.29 },
  { id: 2, coins: 70, price: 1.00 },
  { id: 3, coins: 350, price: 5.00 },
  { id: 4, coins: 700, price: 10.00 },
  { id: 5, coins: 1400, price: 20.00 },
  { id: 6, coins: 3500, price: 50.00 },
  { id: 7, coins: 17500, price: 250.00 },
  { id: 8, coins: 0, price: 0, isCustom: true },
];

// FIX: Export TikTokLogoPath to be used in other components.
export const TikTokLogoPath = () => (
    <path d="M184 80.8a46.5 46.5 0 01-19.4-39V34h-28v122.3a34.8 34.8 0 01-69.7 0 34.8 34.8 0 0131.9-34.6V93.3c-34.8 1.9-62.5 30.6-62.5 65.5 0 36.2 29.3 65.5 65.5 65.5s65.5-29.3 65.5-65.5V110a74.2 74.2 0 0045.8 15V96.7c-10.1 0-20.1-3.3-28.6-9.4z"/>
);


export const TikTokIcon = () => (
    <svg className="h-10 w-10" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="black"/>
        <svg viewBox="0 0 256 256" x="4" y="4" width="16" height="16" fill="white">
            <TikTokLogoPath />
        </svg>
    </svg>
);

export const CoinIcon = ({className}: {className?: string}) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 50 50" fill="none">
            <defs>
                <filter id="coin-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.3"/>
                </filter>
            </defs>
            <g filter="url(#coin-shadow)">
                {/* Lighter border */}
                <circle cx="25" cy="25" r="20" fill="#FCE97F"/>
                {/* Darker face */}
                <circle cx="25" cy="25" r="17" fill="#F7C948"/>
                {/* TikTok Logo */}
                 <svg viewBox="0 0 256 256" x="12" y="12" width="26" height="26" fill="#FFFBEB">
                     <TikTokLogoPath />
                </svg>
            </g>
        </svg>
    );
};


export const InfoIcon = ({className}: {className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${className}`} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>
);

export const VisaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="10" viewBox="0 0 780 500">
  <rect width="780" height="500" fill="#1a1f71"/>
  <text x="50%" y="60%" font-size="220" font-family="Arial Black, sans-serif" fill="white" text-anchor="middle">VISA</text>
</svg>

);
export const MastercardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 780 500">
  <rect width="780" height="500" fill="white"/>
  <circle cx="310" cy="250" r="150" fill="#eb001b"/>
  <circle cx="470" cy="250" r="150" fill="#f79e1b"/>
  <text x="50%" y="90%" font-size="120" font-family="Arial Black, sans-serif" fill="black" text-anchor="middle">Mastercard</text>
</svg>

);
export const PaypalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="30" viewBox="0 0 780 500">
  <rect width="780" height="500" fill="white"/>
  <text x="50%" y="55%" font-size="150" font-family="Arial Black, sans-serif" fill="#003087" text-anchor="middle">PayPal</text>
</svg>