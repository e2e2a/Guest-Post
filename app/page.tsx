import React from 'react';

export default function ComingSoon() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-slate-50 text-slate-800 px-4'>
      <div className='flex flex-col sm:flex-row justify-center items-center sm:gap-x-2 mb-4'>
        <div className='text-blue-600 animate-pulse text-8xl sm:text-6xl'>🚧 </div>
        <h1 className='text-3xl font-semibold'>Coming Soon</h1>
      </div>

      <p className='text-center max-w-md text-slate-600 mb-6'>Our guest posting platform is almost ready! ✨ We’re building a space where writers and creators can share their voices with the world.</p>

      <div className='text-sm text-slate-500'>🚧 Launching very soon — stay tuned!</div>
    </div>
  );
}
