'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { analyzeContent, type AnalysisState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { Loader2, Search } from 'lucide-react';
import { AnalysisResults } from '@/components/analysis-results';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { useEffect } from 'react';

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
        <>
          <Search className="mr-2 h-5 w-5" />
          Search
        </>
      )}
    </Button>
  );
}

const services = [
  {
    title: 'Message analysis',
    description: "our Message Analysis service checks your WhatsApp messages in detail. We spot any risks and confirm if they're real, by reviewing the content, context, and source, so you stay safe and informed.",
  },
  {
    title: 'Link safety check',
    description: 'With our Link Safety Check service, we scrutinize URLs to detect fraudulent links and unsafe content. Our technology alerts you to potential risks, helping you safeguard the web with confidence.',
  },
  {
    title: 'Digital trust code',
    description: 'our Digital Trust Code feature forms a quick summary of message and link safety. It explains why any risks were found, so you can understand and avoid unsafe communications.',
  }
];

export default function Home() {
  const [state, formAction] = useActionState(analyzeContent, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.status === 'success' && state.data) {
      if (state.data.isSafe) {
        toast({
          title: 'Verified',
          description: 'This content appears to be safe.',
          action: <CheckCircle2 className="text-green-500" />,
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Potentially Unsafe',
          description: 'This content has been flagged as potentially unsafe.',
          action: <AlertTriangle className="text-white" />,
        });
      }
    } else if (state.status === 'error' && !state.errors) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="flex flex-col items-center min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      <header className="text-center mb-12">
        <div className="inline-block mb-4">
          <Logo />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-primary tracking-tighter">
          TrustNavigator
        </h1>
        <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
          Your AI-powered shield against digital deception. Paste any text to assess its trustworthiness.
        </p>
      </header>

      <main className="w-full max-w-5xl space-y-16">
        <section>
          <div className="w-full max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-6">Enter your message</h2>
            <Card className="shadow-lg border-2 border-primary/10">
              <CardContent className="p-6">
                <form action={formAction} className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Input
                      name="content"
                      placeholder="Enter message here..."
                      className="flex-grow text-base h-12"
                      required
                      aria-label="Content to analyze"
                    />
                    <SubmitButton />
                  </div>
                  <p className="text-sm text-destructive min-h-[20px]">
                    {state.errors?.content?.[0]}
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
        
        <AnalysisResults state={state} />

        <section className="w-full max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div className="lg:sticky lg:top-8">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Services We Provide</h2>
              </div>
              <div className="grid grid-cols-1 gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {services.slice(0, 2).map((service) => (
                    <Card key={service.title} className="bg-card border-border/80 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out">
                      <CardHeader>
                        <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-base text-muted-foreground pt-0">
                        <p>{service.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <div className="flex justify-center">
                    <Card key={services[2].title} className="w-full sm:w-1/2 bg-card border-border/80 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out">
                        <CardHeader>
                        <CardTitle className="text-xl font-semibold">{services[2].title}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-base text-muted-foreground pt-0">
                        <p>{services[2].description}</p>
                        </CardContent>
                    </Card>
                </div>
              </div>
          </div>
        </section>

      </main>

      <footer className="text-center mt-16 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TrustNavigator. All rights reserved.</p>
      </footer>
    </div>
  );
}
