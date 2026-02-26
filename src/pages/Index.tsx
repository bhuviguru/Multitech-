import { useState } from "react";
import { EventFormData } from "@/types/event";
import EventForm from "@/components/EventForm";
import ResultsView from "@/components/ResultsView";
import { Sparkles } from "lucide-react";

const Index = () => {
  const [generatedData, setGeneratedData] = useState<EventFormData | null>(null);

  if (generatedData) {
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <ResultsView data={generatedData} onBack={() => setGeneratedData(null)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="hero-gradient py-16 sm:py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-body font-medium text-primary">Event Planning Made Easy</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mb-4 leading-tight">
            Plan your event<br />
            <span className="text-gradient">in minutes</span>
          </h1>
          <p className="text-primary-foreground/60 font-body text-base sm:text-lg max-w-md mx-auto">
            Enter your event details and get a complete suite of planning documents — checklists, budgets, invitations, and more.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="px-4 -mt-8 pb-16">
        <EventForm onGenerate={setGeneratedData} />
      </div>
    </div>
  );
};

export default Index;
