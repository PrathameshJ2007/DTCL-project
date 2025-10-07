'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type TrustScoreGaugeProps = {
  score: number;
};

const getScoreColor = (score: number): string => {
  if (score < 40) return 'text-destructive';
  if (score < 70) return 'text-yellow-500';
  return 'text-green-500';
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
  
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  // We want a gap at the bottom, so we'll use about 75% of the circle
  const arcLength = circumference * 0.75;
  const offset = arcLength - (displayScore / 100) * arcLength;

  const colorClass = getScoreColor(score);
  const colorHex = getScoreColorHex(score);

  return (
    <div className="relative flex flex-col items-center justify-center w-48 h-48" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={100} aria-label={`Trust Score: ${score} out of 100`}>
      <svg width="200" height="200" viewBox="0 0 200 200" className="absolute" style={{ transform: 'rotate(135deg)' }}>
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="16"
          strokeDasharray={arcLength}
          strokeLinecap="round"
        />
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke={colorHex}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={arcLength}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={cn("text-5xl font-bold font-headline", colorClass)} style={{color: colorHex}}>
          {Math.round(displayScore)}
        </span>
        <span className="text-sm font-medium text-muted-foreground">Trust Score</span>
      </div>
    </div>
  );
}
