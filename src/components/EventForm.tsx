import { useState } from "react";
import { EventFormData, EVENT_TYPES, VENUE_TYPES, DURATION_UNITS, AUDIENCE_RANGES, BUDGET_RANGES } from "@/types/event";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarDays, Users, Wallet, MapPin, Sparkles, FileText } from "lucide-react";

const initialData: EventFormData = {
  eventType: "",
  eventName: "",
  eventDate: "",
  duration: "",
  durationUnit: "Days",
  audienceSize: "",
  budgetMin: "",
  budgetMax: "",
  venueType: "",
  description: "",
  organizerName: "",
  organizerEmail: "",
  collegeName: "",
};

interface EventFormProps {
  onGenerate: (data: EventFormData) => void;
}

export default function EventForm({ onGenerate }: EventFormProps) {
  const [form, setForm] = useState<EventFormData>(initialData);
  const [step, setStep] = useState(0);

  const update = (field: keyof EventFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    if (step === 0) return form.eventType && form.eventName;
    if (step === 1) return form.eventDate && form.duration;
    if (step === 2) return form.audienceSize && form.budgetMax && form.venueType;
    return true;
  };

  const handleGenerate = () => {
    onGenerate(form);
  };

  const steps = [
    {
      title: "Event Basics",
      icon: <FileText className="h-5 w-5" />,
      content: (
        <div className="space-y-5">
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Event Type</Label>
            <Select value={form.eventType} onValueChange={(v) => update("eventType", v)}>
              <SelectTrigger className="bg-card border-border">
                <SelectValue placeholder="Select event type" />
              </SelectTrigger>
              <SelectContent>
                {EVENT_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Event Name</Label>
            <Input
              placeholder="e.g., TechVista 2025"
              value={form.eventName}
              onChange={(e) => update("eventName", e.target.value)}
              className="bg-card border-border"
            />
          </div>
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Brief Description (optional)</Label>
            <Textarea
              placeholder="Describe your event in a few sentences..."
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              className="bg-card border-border resize-none"
              rows={3}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Date & Duration",
      icon: <CalendarDays className="h-5 w-5" />,
      content: (
        <div className="space-y-5">
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Event Date</Label>
            <Input
              type="date"
              value={form.eventDate}
              onChange={(e) => update("eventDate", e.target.value)}
              className="bg-card border-border"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-foreground mb-2 block">Duration</Label>
              <Input
                type="number"
                placeholder="e.g., 2"
                value={form.duration}
                onChange={(e) => update("duration", e.target.value)}
                className="bg-card border-border"
                min="1"
              />
            </div>
            <div>
              <Label className="text-sm font-medium text-foreground mb-2 block">Unit</Label>
              <Select value={form.durationUnit} onValueChange={(v) => update("durationUnit", v)}>
                <SelectTrigger className="bg-card border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DURATION_UNITS.map((u) => (
                    <SelectItem key={u} value={u}>{u}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Scale & Venue",
      icon: <Users className="h-5 w-5" />,
      content: (
        <div className="space-y-5">
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Expected Audience Size</Label>
            <Select value={form.audienceSize} onValueChange={(v) => update("audienceSize", v)}>
              <SelectTrigger className="bg-card border-border">
                <SelectValue placeholder="Select audience range" />
              </SelectTrigger>
              <SelectContent>
                {AUDIENCE_RANGES.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Budget Range</Label>
            <Select value={form.budgetMax} onValueChange={(v) => update("budgetMax", v)}>
              <SelectTrigger className="bg-card border-border">
                <SelectValue placeholder="Select budget range" />
              </SelectTrigger>
              <SelectContent>
                {BUDGET_RANGES.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Venue Type</Label>
            <Select value={form.venueType} onValueChange={(v) => update("venueType", v)}>
              <SelectTrigger className="bg-card border-border">
                <SelectValue placeholder="Select venue type" />
              </SelectTrigger>
              <SelectContent>
                {VENUE_TYPES.map((v) => (
                  <SelectItem key={v} value={v}>{v}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      ),
    },
    {
      title: "Organizer Details",
      icon: <MapPin className="h-5 w-5" />,
      content: (
        <div className="space-y-5">
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Organizer / Committee Name</Label>
            <Input
              placeholder="e.g., CSE Student Council"
              value={form.organizerName}
              onChange={(e) => update("organizerName", e.target.value)}
              className="bg-card border-border"
            />
          </div>
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">Contact Email</Label>
            <Input
              type="email"
              placeholder="e.g., events@college.edu"
              value={form.organizerEmail}
              onChange={(e) => update("organizerEmail", e.target.value)}
              className="bg-card border-border"
            />
          </div>
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">College / Institution Name</Label>
            <Input
              placeholder="e.g., ABC Institute of Technology"
              value={form.collegeName}
              onChange={(e) => update("collegeName", e.target.value)}
              className="bg-card border-border"
            />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Step indicators */}
      <div className="flex items-center justify-between mb-8 px-2">
        {steps.map((s, i) => (
          <button
            key={i}
            onClick={() => i <= step ? setStep(i) : undefined}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              i === step
                ? "text-primary"
                : i < step
                ? "text-foreground cursor-pointer"
                : "text-muted-foreground"
            }`}
          >
            <span
              className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-semibold transition-all ${
                i === step
                  ? "bg-primary text-primary-foreground"
                  : i < step
                  ? "bg-secondary text-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {i + 1}
            </span>
            <span className="hidden sm:inline">{s.title}</span>
          </button>
        ))}
      </div>

      {/* Form content */}
      <div className="bg-card rounded-lg border border-border p-6 sm:p-8 card-elevated animate-fade-in">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-primary">{steps[step].icon}</span>
          <h2 className="font-display text-xl font-semibold text-foreground">{steps[step].title}</h2>
        </div>

        {steps[step].content}

        <div className="flex justify-between mt-8 pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={() => setStep(step - 1)}
            disabled={step === 0}
            className="font-body"
          >
            Back
          </Button>

          {step < steps.length - 1 ? (
            <Button
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
              className="font-body bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleGenerate}
              disabled={!canProceed()}
              className="font-body bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
            >
              <Sparkles className="h-4 w-4" />
              Generate Documents
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
