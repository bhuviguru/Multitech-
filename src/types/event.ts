export interface EventFormData {
  eventType: string;
  eventName: string;
  eventDate: string;
  duration: string;
  durationUnit: string;
  audienceSize: string;
  budgetMin: string;
  budgetMax: string;
  venueType: string;
  description: string;
  organizerName: string;
  organizerEmail: string;
  collegeName: string;
}

export const EVENT_TYPES = [
  "Technical Fest",
  "Cultural Event",
  "Workshop",
  "Seminar",
  "Hackathon",
  "Symposium",
  "Conference",
  "Sports Event",
  "Social Gathering",
] as const;

export const VENUE_TYPES = [
  "College Campus",
  "Auditorium",
  "Outdoor Space",
  "Online Platform",
  "Hybrid",
  "Convention Center",
] as const;

export const DURATION_UNITS = ["Hours", "Days", "Weeks"] as const;

export const AUDIENCE_RANGES = [
  "Under 50",
  "50 – 100",
  "100 – 300",
  "300 – 500",
  "500 – 1000",
  "1000+",
] as const;

export const BUDGET_RANGES = [
  "Under ₹10,000",
  "₹10,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "₹5,00,000 – ₹10,00,000",
  "₹10,00,000+",
] as const;
