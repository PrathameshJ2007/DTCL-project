'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { analyzeContent, type AnalysisState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { Loader2 } from 'lucide-react';
import { AnalysisResults } from '@/components/analysis-results';

const initialState: AnalysisState = {
  status: 'initial',
  message: null,
  data: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full sm:w-auto font-semibold"
      size="lg"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Analyzing...
        </>
      ) : (
        'Analyze Content'
      )}
    </Button>
  );
}

export default function Home() {
  const [state, formAction] = useActionState(analyzeContent, initialState);

  return (
    <div className="flex flex-col items-center min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      <header className="text-center mb-8">
        <div className="inline-block mb-4">
          <Logo />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-primary-dark tracking-tight font-headline">
          TrustGuard
        </h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Your AI-powered shield against digital deception. Paste any text to assess its trustworthiness.
        </p>
      </header>

      <main className="w-full max-w-3xl space-y-8">
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <form action={formAction} className="space-y-4">
              <Textarea
                name="content"
                placeholder="Paste WhatsApp messages, emails, website links, or any text here..."
                className="min-h-[150px] text-base"
                required
                aria-label="Content to analyze"
              />
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                 <p className="text-sm text-destructive min-h-[20px] order-2 sm:order-1">
                  {state.errors?.content?.[0]}
                </p>
                <div className="w-full sm:w-auto order-1 sm:order-2">
                   <SubmitButton />
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
        
        <AnalysisResults state={state} />
      </main>

      <footer className="text-center mt-12 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TrustGuard. Powered by Firebase and Google AI.</p>
      </footer>
    </div>
  );
}
