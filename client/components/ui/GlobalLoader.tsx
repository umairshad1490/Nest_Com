import React from 'react';

export default function GlobalLoader({ text = "LOADING..." }: { text?: string }) {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-background/80 backdrop-blur-sm transition-all duration-300">
      <div className="relative flex flex-col items-center gap-6">
        {/* Soft glowing background aura */}
        <div className="absolute -inset-8 bg-primary/30 blur-3xl rounded-full"></div>

        {/* Dynamic Multi-ring Spinner */}
        <div className="relative flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-t-4 border-primary animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-b-4 border-indigo-500 animate-[spin_1.5s_linear_infinite_reverse]"></div>
          <div className="absolute inset-4 rounded-full border-l-4 border-purple-500 animate-[spin_2s_ease-in-out_infinite]"></div>
          <div className="h-6 w-6 rounded-full bg-primary/80 animate-pulse shadow-[0_0_15px_rgba(var(--primary),0.5)]"></div>
        </div>

        {/* Loading Text */}
        <p className="text-xs font-bold tracking-[0.3em] text-foreground/80 animate-pulse uppercase">
          {text}
        </p>
      </div>
    </div>
  );
}
