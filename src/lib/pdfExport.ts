import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { EventFormData } from "@/types/event";
import {
  generateChecklist,
  generateBudget,
  generateSponsorshipProposal,
  generateInvitations,
  generateSchedule,
  generateRoles,
} from "@/lib/generators";

const AMBER: [number, number, number] = [217, 149, 20];
const DARK: [number, number, number] = [20, 24, 33];
const GRAY: [number, number, number] = [120, 120, 130];
const LIGHT_BG: [number, number, number] = [245, 246, 248];

function addHeader(doc: jsPDF, title: string, y: number): number {
  doc.setFillColor(...DARK);
  doc.rect(0, y, doc.internal.pageSize.width, 12, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(255, 255, 255);
  doc.text(title, 14, y + 8);
  return y + 18;
}

function addSubheader(doc: jsPDF, text: string, y: number): number {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...AMBER);
  doc.text(text, 14, y);
  return y + 7;
}

function addBody(doc: jsPDF, text: string, y: number, maxWidth = 180): number {
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(60, 60, 65);
  const lines = doc.splitTextToSize(text, maxWidth);
  const lineHeight = 4.5;
  const pageHeight = doc.internal.pageSize.height;
  for (const line of lines) {
    if (y > pageHeight - 20) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, 14, y);
    y += lineHeight;
  }
  return y + 2;
}

function checkPage(doc: jsPDF, y: number, needed = 30): number {
  if (y > doc.internal.pageSize.height - needed) {
    doc.addPage();
    return 20;
  }
  return y;
}

function addFooter(doc: jsPDF, eventName: string) {
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    const h = doc.internal.pageSize.height;
    const w = doc.internal.pageSize.width;
    doc.setFontSize(7);
    doc.setTextColor(...GRAY);
    doc.text(`${eventName} — Planning Document`, 14, h - 8);
    doc.text(`Page ${i} of ${pageCount}`, w - 14, h - 8, { align: "right" });
    doc.setDrawColor(220, 220, 225);
    doc.line(14, h - 12, w - 14, h - 12);
  }
}

export function exportPDF(data: EventFormData) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.width;
  const eventName = data.eventName || data.eventType;

  // ---- Cover ----
  doc.setFillColor(...DARK);
  doc.rect(0, 0, W, 100, "F");
  doc.setFillColor(...AMBER);
  doc.rect(14, 70, 40, 2, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.setTextColor(255, 255, 255);
  doc.text(eventName, 14, 45);

  doc.setFontSize(12);
  doc.setTextColor(200, 200, 210);
  doc.text("Event Planning Documentation", 14, 55);

  doc.setFontSize(10);
  doc.setTextColor(80, 80, 90);
  let cy = 112;
  const meta = [
    `Event Type: ${data.eventType}`,
    `Date: ${data.eventDate || "TBD"}`,
    `Duration: ${data.duration} ${data.durationUnit}`,
    `Audience: ${data.audienceSize}`,
    `Venue: ${data.venueType}`,
    `Budget: ${data.budgetMax}`,
    `Organizer: ${data.organizerName || "—"}`,
    `Institution: ${data.collegeName || "—"}`,
  ];
  for (const line of meta) {
    doc.text(line, 14, cy);
    cy += 6;
  }

  if (data.description) {
    cy += 4;
    cy = addBody(doc, data.description, cy);
  }

  // ---- Checklist ----
  doc.addPage();
  const checklist = generateChecklist(data);
  let y = 15;

  const renderChecklist = (title: string, items: string[]) => {
    y = checkPage(doc, y, 20);
    y = addSubheader(doc, title, y);
    for (const item of items) {
      y = checkPage(doc, y);
      doc.setDrawColor(...GRAY);
      doc.rect(14, y - 3, 3, 3);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(50, 50, 55);
      doc.text(item, 20, y);
      y += 5.5;
    }
    y += 4;
  };

  y = addHeader(doc, "EVENT CHECKLIST", y);
  renderChecklist("Pre-Event", checklist.preEvent);
  renderChecklist("During Event", checklist.duringEvent);
  renderChecklist("Post-Event", checklist.postEvent);

  // ---- Budget ----
  doc.addPage();
  y = 15;
  const budget = generateBudget(data);
  y = addHeader(doc, "BUDGET ESTIMATION", y);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...DARK);
  doc.text(`₹${budget.total.toLocaleString()}`, 14, y + 4);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...GRAY);
  doc.text("Estimated Total Budget", 55, y + 4);
  y += 14;

  autoTable(doc, {
    startY: y,
    head: [["Category", "Amount (₹)", "Percentage"]],
    body: budget.categories.map((c) => [c.name, `₹${c.amount.toLocaleString()}`, `${c.percentage}%`]),
    styles: { fontSize: 9, cellPadding: 3, font: "helvetica" },
    headStyles: { fillColor: DARK, textColor: [255, 255, 255] as [number, number, number], fontStyle: "bold" },
    alternateRowStyles: { fillColor: LIGHT_BG },
    margin: { left: 14, right: 14 },
  });

  // ---- Sponsorship ----
  doc.addPage();
  y = 15;
  const proposal = generateSponsorshipProposal(data);
  y = addHeader(doc, "SPONSORSHIP PROPOSAL", y);

  for (const section of proposal.sections) {
    y = checkPage(doc, y, 25);
    y = addSubheader(doc, section.heading, y);
    y = addBody(doc, section.content, y);
    y += 4;
  }

  // ---- Invitations ----
  doc.addPage();
  y = 15;
  const invitations = generateInvitations(data);
  y = addHeader(doc, "INVITATION DRAFTS", y);

  y = addSubheader(doc, "Formal Invitation", y);
  y = addBody(doc, invitations.formal, y);
  y += 6;
  y = checkPage(doc, y, 40);
  y = addSubheader(doc, "Informal Invitation", y);
  y = addBody(doc, invitations.informal, y);

  // ---- Schedule ----
  doc.addPage();
  y = 15;
  const schedule = generateSchedule(data);
  y = addHeader(doc, "EVENT SCHEDULE", y);

  for (const day of schedule) {
    y = checkPage(doc, y, 20);
    y = addSubheader(doc, day.day, y);

    autoTable(doc, {
      startY: y,
      head: [["Time", "Activity"]],
      body: day.slots.map((s) => [s.time, s.activity]),
      styles: { fontSize: 9, cellPadding: 3, font: "helvetica" },
      headStyles: { fillColor: DARK, textColor: [255, 255, 255] as [number, number, number], fontStyle: "bold" },
      alternateRowStyles: { fillColor: LIGHT_BG },
      margin: { left: 14, right: 14 },
    });

    y = (doc as any).lastAutoTable.finalY + 8;
  }

  // ---- Roles ----
  doc.addPage();
  y = 15;
  const roles = generateRoles(data);
  y = addHeader(doc, "ROLE ASSIGNMENTS", y);

  autoTable(doc, {
    startY: y,
    head: [["Role", "Count", "Responsibilities"]],
    body: roles.map((r) => [r.role, `×${r.count}`, r.responsibilities]),
    styles: { fontSize: 9, cellPadding: 3, font: "helvetica" },
    headStyles: { fillColor: DARK, textColor: [255, 255, 255] as [number, number, number], fontStyle: "bold" },
    alternateRowStyles: { fillColor: LIGHT_BG },
    columnStyles: { 0: { fontStyle: "bold", cellWidth: 40 }, 1: { cellWidth: 15, halign: "center" } },
    margin: { left: 14, right: 14 },
  });

  // ---- Footers ----
  addFooter(doc, eventName);

  doc.save(`${eventName.replace(/\s+/g, "-").toLowerCase()}-planning-docs.pdf`);
}
