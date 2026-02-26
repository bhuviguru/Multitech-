import { useState } from "react";
import { EventFormData } from "@/types/event";
import { exportPDF } from "@/lib/pdfExport";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  generateChecklist,
  generateBudget,
  generateSponsorshipProposal,
  generateInvitations,
  generateSchedule,
  generateRoles,
} from "@/lib/generators";
import {
  CheckSquare, Wallet, Handshake, Mail, Clock, UsersRound, ArrowLeft, Download, Copy, Check, FileDown,
} from "lucide-react";

interface ResultsViewProps {
  data: EventFormData;
  onBack: () => void;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2 text-xs">
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      {copied ? "Copied" : "Copy"}
    </Button>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4 animate-fade-in">
      <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
      {children}
    </div>
  );
}

function ChecklistItem({ text, defaultChecked = false }: { text: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <label className="flex items-start gap-3 py-2 px-3 rounded-md hover:bg-muted/50 cursor-pointer transition-colors">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setChecked(!checked)}
        className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
      />
      <span className={`text-sm font-body ${checked ? "line-through text-muted-foreground" : "text-foreground"}`}>
        {text}
      </span>
    </label>
  );
}

export default function ResultsView({ data, onBack }: ResultsViewProps) {
  const checklist = generateChecklist(data);
  const budget = generateBudget(data);
  const proposal = generateSponsorshipProposal(data);
  const invitations = generateInvitations(data);
  const schedule = generateSchedule(data);
  const roles = generateRoles(data);

  const allText = [
    "=== EVENT CHECKLIST ===",
    "\n--- Pre-Event ---",
    ...checklist.preEvent,
    "\n--- During Event ---",
    ...checklist.duringEvent,
    "\n--- Post-Event ---",
    ...checklist.postEvent,
    "\n\n=== BUDGET BREAKDOWN ===",
    `Total: ₹${budget.total.toLocaleString()}`,
    ...budget.categories.map((c) => `${c.name}: ₹${c.amount.toLocaleString()} (${c.percentage}%)`),
    "\n\n=== SPONSORSHIP PROPOSAL ===",
    ...proposal.sections.map((s) => `${s.heading}\n${s.content}`),
    "\n\n=== FORMAL INVITATION ===",
    invitations.formal,
    "\n\n=== INFORMAL INVITATION ===",
    invitations.informal,
    "\n\n=== SCHEDULE ===",
    ...schedule.flatMap((d) => [d.day, ...d.slots.map((s) => `${s.time} — ${s.activity}`)]),
    "\n\n=== ROLE ASSIGNMENTS ===",
    ...roles.map((r) => `${r.role} (×${r.count}): ${r.responsibilities}`),
  ].join("\n");

  const handleDownload = () => {
    const blob = new Blob([allText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${data.eventName || "event"}-planning-docs.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabItems = [
    { value: "checklist", label: "Checklist", icon: <CheckSquare className="h-4 w-4" /> },
    { value: "budget", label: "Budget", icon: <Wallet className="h-4 w-4" /> },
    { value: "sponsorship", label: "Sponsorship", icon: <Handshake className="h-4 w-4" /> },
    { value: "invitations", label: "Invitations", icon: <Mail className="h-4 w-4" /> },
    { value: "schedule", label: "Schedule", icon: <Clock className="h-4 w-4" /> },
    { value: "roles", label: "Roles", icon: <UsersRound className="h-4 w-4" /> },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2">
            <ArrowLeft className="h-4 w-4" /> Back to form
          </button>
          <h2 className="font-display text-2xl font-bold text-foreground">{data.eventName || data.eventType}</h2>
          <p className="text-sm text-muted-foreground font-body mt-1">
            {data.eventType} · {data.eventDate} · {data.duration} {data.durationUnit} · {data.audienceSize} attendees
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => exportPDF(data)} className="gap-2 font-body bg-primary text-primary-foreground hover:bg-primary/90">
            <FileDown className="h-4 w-4" /> Export PDF
          </Button>
          <Button onClick={handleDownload} variant="outline" className="gap-2 font-body">
            <Download className="h-4 w-4" /> TXT
          </Button>
        </div>
      </div>

      <Tabs defaultValue="checklist" className="w-full">
        <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-muted/50 p-1 rounded-lg mb-6">
          {tabItems.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="flex items-center gap-1.5 text-xs sm:text-sm font-body data-[state=active]:bg-card data-[state=active]:shadow-sm flex-1 min-w-0"
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="bg-card rounded-lg border border-border p-6 card-elevated">
          <TabsContent value="checklist" className="mt-0">
            <Section title="Pre-Event Tasks">
              {checklist.preEvent.map((item, i) => <ChecklistItem key={i} text={item} />)}
            </Section>
            <div className="border-t border-border my-6" />
            <Section title="During Event">
              {checklist.duringEvent.map((item, i) => <ChecklistItem key={i} text={item} />)}
            </Section>
            <div className="border-t border-border my-6" />
            <Section title="Post-Event">
              {checklist.postEvent.map((item, i) => <ChecklistItem key={i} text={item} />)}
            </Section>
          </TabsContent>

          <TabsContent value="budget" className="mt-0">
            <Section title="Budget Estimation">
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-display font-bold text-foreground">₹{budget.total.toLocaleString()}</span>
                <span className="text-sm text-muted-foreground">estimated total</span>
              </div>
              <div className="space-y-3">
                {budget.categories.map((cat, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex justify-between text-sm font-body">
                      <span className="text-foreground">{cat.name}</span>
                      <span className="text-muted-foreground">₹{cat.amount.toLocaleString()} ({cat.percentage}%)</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-700"
                        style={{ width: `${cat.percentage}%`, animationDelay: `${i * 100}ms` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </TabsContent>

          <TabsContent value="sponsorship" className="mt-0">
            <div className="flex justify-between items-start mb-4">
              <Section title={proposal.title}>
                <></>
              </Section>
              <CopyButton text={proposal.sections.map((s) => `${s.heading}\n${s.content}`).join("\n\n")} />
            </div>
            <div className="space-y-6">
              {proposal.sections.map((section, i) => (
                <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                  <h4 className="font-display font-semibold text-foreground mb-2">{section.heading}</h4>
                  <p className="text-sm text-muted-foreground font-body whitespace-pre-line leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="invitations" className="mt-0 space-y-8">
            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-display font-semibold text-foreground">Formal Invitation</h4>
                <CopyButton text={invitations.formal} />
              </div>
              <div className="bg-muted/30 rounded-lg p-5 border border-border">
                <p className="text-sm font-body text-foreground whitespace-pre-line leading-relaxed">{invitations.formal}</p>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-display font-semibold text-foreground">Informal Invitation</h4>
                <CopyButton text={invitations.informal} />
              </div>
              <div className="bg-muted/30 rounded-lg p-5 border border-border">
                <p className="text-sm font-body text-foreground whitespace-pre-line leading-relaxed">{invitations.informal}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="schedule" className="mt-0">
            <Section title="Event Schedule">
              <div className="space-y-6">
                {schedule.map((day, di) => (
                  <div key={di}>
                    <h4 className="font-display font-semibold text-primary mb-3">{day.day}</h4>
                    <div className="space-y-1">
                      {day.slots.map((slot, si) => (
                        <div
                          key={si}
                          className={`flex items-center gap-4 py-2.5 px-3 rounded-md text-sm font-body animate-fade-in ${
                            slot.type === "break"
                              ? "bg-muted/30 text-muted-foreground"
                              : slot.type === "ceremony"
                              ? "bg-primary/5 text-foreground"
                              : "text-foreground"
                          }`}
                          style={{ animationDelay: `${si * 50}ms` }}
                        >
                          <span className="font-medium w-32 shrink-0 text-muted-foreground">{slot.time}</span>
                          <span>{slot.activity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </TabsContent>

          <TabsContent value="roles" className="mt-0">
            <Section title="Team Role Assignments">
              <div className="grid gap-3">
                {roles.map((role, i) => (
                  <div
                    key={i}
                    className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-4 rounded-lg bg-muted/30 border border-border animate-fade-in"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <div className="flex items-center gap-3 sm:w-48 shrink-0">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-xs font-bold">
                        ×{role.count}
                      </span>
                      <span className="font-medium text-sm text-foreground">{role.role}</span>
                    </div>
                    <span className="text-sm text-muted-foreground font-body">{role.responsibilities}</span>
                  </div>
                ))}
              </div>
            </Section>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
