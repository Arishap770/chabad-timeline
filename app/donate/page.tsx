// app/donate/page.tsx
'use client'; // This must be a Client Component

import React, { useState, FormEvent } from 'react';
import Link from 'next/link'; // Import Link for better Next.js navigation


const CASH_APP_URL = 'https://cash.app/$arishap1'; 


export default function DonatePage() {
  const [amount, setAmount] = useState(18); // Default donation amount
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Calls your API route (app/api/checkout_session/route.ts)
      const response = await fetch('/api/checkout_session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount }),
      });

      const data = await response.json();

      if (data.url) {
        // 2. Redirect user to Stripe's hosted checkout page
        window.location.href = data.url;
      } else {
        alert(data.error || 'Something went wrong. Please try again.');
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
      alert('An unexpected error occurred.');
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-6 text-center">Make a Donation</h1>
        
        <form onSubmit={handleSubmit}>
          {/* ... Existing input fields for amount ... */}
          <div className="mb-6">
            <label htmlFor="amount" className="block text-lg font-medium text-gray-700 mb-2">
              Donation Amount (USD)
            </label>
            <input
              type="number"
              id="amount"
              min="1"
              step="1"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm text-xl text-center"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-md shadow-lg text-lg font-semibold text-white bg-green-600 hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? 'Processing...' : `Donate $${amount} (via Stripe)`}
          </button>
        </form>
        
        {/* ======================================= */}
        {/* ======== CASH APP INTEGRATION ========= */}
        {/* ======================================= */}
        
        {/* Separator */}
        <div className="text-center my-4 text-gray-500 font-medium">OR</div> 

        {/* Cash App Link Button */}
        <a 
          href={CASH_APP_URL} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="block text-center w-full py-3 px-4 rounded-md shadow-lg text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition duration-150"
        >
          Donate via Cash App
        </a>
        
      </div>
    </div>
  );
}
