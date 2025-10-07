'use client';

import { useFormStatus } from 'react-dom';
import type { AnalysisState } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrustScoreGauge } from '@/components/trust-score-gauge';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, CheckCircle2, Info, ServerCrash, Sparkles, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Separator } from './ui/separator';

function LoadingSkeleton() {
  return (
    <Card className="shadow-lg animate-pulse">
      <CardHeader>
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-5 w-1/2" />
      </CardHeader>
      <CardContent className="grid gap-8 md:grid-cols-5">
        <div className="md:col-span-2 flex flex-col items-center justify-center gap-4">
          <Skeleton className="h-48 w-48 rounded-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
        <div className="md:col-span-3 space-y-4">
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </CardContent>
    </Card>
  );
}

function InitialState() {
  return (
    <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
      <Info className="mx-auto h-12 w-12 text-muted-foreground" />
      <h3 className="mt-4 text-lg font-medium text-foreground">Awaiting Input</h3>
      <p className="mt-1 text-sm text-muted-foreground">Your analysis results will appear here.</p>
    </div>
  )
}

function ErrorState({ message }: { message: string }) {
   return (
    <Alert variant="destructive">
      <ServerCrash className="h-4 w-4" />
      <AlertTitle>Analysis Failed</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}


function ResultsDisplay({ data }: { data: NonNullable<AnalysisState['data']> }) {
  const { isSafe, trustScore, summary, safetyReason, positiveSignals, negativeSignals } = data;

  return (
    <Card className="shadow-lg overflow-hidden">
      <CardHeader className={isSafe ? "bg-green-500/10" : "bg-destructive/10"}>
        <div className="flex items-center gap-3">
          {isSafe ? (
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          ) : (
            <AlertTriangle className="h-8 w-8 text-destructive" />
          )}
          <div>
            <CardTitle className="text-2xl font-bold">
              {isSafe ? 'Content Appears Safe' : 'Potentially Unsafe'}
            </CardTitle>
            <CardDescription className="text-base">{safetyReason}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 grid gap-8 md:grid-cols-2">
        <div className="flex flex-col items-center justify-center text-center gap-4 border-b md:border-b-0 md:border-r pb-6 md:pb-0 md:pr-6">
           <TrustScoreGauge score={trustScore} />
        </div>
        <div className="space-y-6">
          <div>
              <h3 className="flex items-center text-xl font-semibold mb-3 text-green-600">
                  <ThumbsUp className="h-5 w-5 mr-2" />
                  Positive Signals
              </h3>
              {positiveSignals.length > 0 ? (
                <ul className="list-disc pl-5 space-y-1 text-foreground/90">
                  {positiveSignals.map((signal, index) => <li key={index}>{signal}</li>)}
                </ul>
              ) : (
                <p className="text-muted-foreground text-sm">No specific positive signals identified.</p>
              )}
          </div>
          <Separator />
          <div>
              <h3 className="flex items-center text-xl font-semibold mb-3 text-destructive">
                  <ThumbsDown className="h-5 w-5 mr-2" />
                  Negative Signals
              </h3>
              {negativeSignals.length > 0 ? (
                <ul className="list-disc pl-5 space-y-1 text-foreground/90">
                  {negativeSignals.map((signal, index) => <li key={index}>{signal}</li>)}
                </ul>
              ) : (
                <p className="text-muted-foreground text-sm">No specific negative signals identified.</p>
              )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


export function AnalysisResults({ state }: { state: AnalysisState }) {
  const { pending } = useFormStatus();

  if (pending) {
    return <LoadingSkeleton />;
  }

  switch (state.status) {
    case 'success':
      return <ResultsDisplay data={state.data!} />;
    case 'error':
      if (state.message && !state.errors) {
        return <ErrorState message={state.message} />;
      }
      return null;
    case 'initial':
    default:
      return <InitialState />;
  }
}
