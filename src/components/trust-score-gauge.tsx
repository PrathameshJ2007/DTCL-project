'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type TrustScoreGaugeProps = {
  score: number;
};

const getScoreColor = (score: number): string => {
  if (score < 40) return 'stroke-destructive';
  if (score < 70) return 'stroke-yellow-500';
  return 'stroke-green-500';
};

const getScoreColorHex = (score: number): string => {
  if (score < 40) return 'hsl(var(--destructive))';
  if (score < 70) return 'hsl(var(--chart-4))';
  return 'hsl(var(--chart-2))';
}

export function TrustScoreGauge({ score }: TrustScoreGaugeProps) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const animation = requestAnimationFrame(() => setDisplayScore(score));
    return () => cancelAnimationFrame(animation);
  }, [score]);
  
  const radius = 50;
  const circumference = Math.PI * radius; // Half circle
  const offset = circumference - (displayScore / 100) * circumference;

  const colorClass = getScoreColor(score);
  const colorHex = getScoreColorHex(score);

  return (
    <div className="relative flex flex-col items-center" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100} aria-label={`Trust Score: ${score} out of 100`}>
      <svg width="200" height="100" viewBox="0 0 200 100" className="-mt-4">
        <path
          d="M 20 90 A 80 80 0 0 1 180 90"
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 20 90 A 80 80 0 0 1 180 90"
          fill="none"
          stroke={colorHex}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute bottom-0 flex flex-col items-center">
        <span className={cn("text-4xl font-bold font-headline", colorClass.replace('stroke-', 'text-'))} style={{color: colorHex}}>
          {Math.round(displayScore)}
        </span>
        <span className="text-sm font-medium text-muted-foreground">Trust Score</span>
      </div>
    </div>
  );
}
