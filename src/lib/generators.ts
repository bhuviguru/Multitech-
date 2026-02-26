import { EventFormData } from "@/types/event";

export function generateChecklist(data: EventFormData) {
  const preEvent = [
    "Define event objectives and goals",
    `Book ${data.venueType.toLowerCase()} venue`,
    "Set up event registration portal",
    "Design and distribute promotional materials",
    "Confirm speakers/performers/mentors",
    "Arrange catering and refreshments",
    "Set up audio-visual equipment",
    "Prepare event collateral (badges, banners, signage)",
    "Send invitations and reminders to attendees",
    "Coordinate with sponsors and partners",
    "Arrange transportation and parking logistics",
    "Prepare volunteer briefing packet",
    "Test all technology and AV systems",
    "Finalize event schedule and share with team",
    "Set up registration/check-in desk",
  ];

  const duringEvent = [
    "Registration and attendee check-in",
    "Welcome address and event inauguration",
    "Monitor schedule and manage transitions",
    "Coordinate with speakers/performers",
    "Manage audience Q&A sessions",
    "Document event with photos and videos",
    "Handle emergencies and contingencies",
    "Distribute event merchandise/kits",
    "Collect real-time attendee feedback",
    "Manage social media updates",
  ];

  const postEvent = [
    "Send thank-you notes to attendees, sponsors, and speakers",
    "Collect and analyze feedback surveys",
    "Compile event photo and video documentation",
    "Prepare financial report and reconcile budget",
    "Conduct team debrief and lessons learned",
    "Share event highlights on social media",
    "Send certificates of participation/appreciation",
    "Archive event materials for future reference",
    "Follow up with sponsors on deliverables",
    "Prepare final event report",
  ];

  if (data.eventType === "Hackathon") {
    preEvent.push("Set up coding environment and tools", "Prepare problem statements/challenges", "Arrange mentors and judges");
    duringEvent.push("Monitor team progress", "Facilitate mentor sessions", "Manage project submissions");
    postEvent.push("Announce winners and distribute prizes", "Share winning project showcases");
  }

  if (data.eventType === "Workshop") {
    preEvent.push("Prepare workshop materials and handouts", "Set up hands-on stations/labs");
    duringEvent.push("Distribute workshop kits", "Facilitate hands-on exercises");
    postEvent.push("Share workshop recordings and resources");
  }

  if (data.venueType === "Online Platform" || data.venueType === "Hybrid") {
    preEvent.push("Set up streaming platform and test connections", "Send virtual join links to participants");
    duringEvent.push("Monitor chat and virtual interactions", "Manage breakout rooms");
  }

  return { preEvent, duringEvent, postEvent };
}

export function generateBudget(data: EventFormData) {
  const budgetMap: Record<string, number> = {
    "Under ₹10,000": 10000,
    "₹10,000 – ₹50,000": 50000,
    "₹50,000 – ₹1,00,000": 100000,
    "₹1,00,000 – ₹5,00,000": 500000,
    "₹5,00,000 – ₹10,00,000": 1000000,
    "₹10,00,000+": 1500000,
  };

  const total = budgetMap[data.budgetMax] || 50000;

  const categories = [
    { name: "Venue & Infrastructure", percentage: 25, amount: Math.round(total * 0.25) },
    { name: "Catering & Refreshments", percentage: 20, amount: Math.round(total * 0.20) },
    { name: "Marketing & Promotion", percentage: 12, amount: Math.round(total * 0.12) },
    { name: "Speakers & Guests", percentage: 15, amount: Math.round(total * 0.15) },
    { name: "Technology & AV", percentage: 10, amount: Math.round(total * 0.10) },
    { name: "Printing & Stationery", percentage: 5, amount: Math.round(total * 0.05) },
    { name: "Prizes & Awards", percentage: 5, amount: Math.round(total * 0.05) },
    { name: "Contingency Fund", percentage: 8, amount: Math.round(total * 0.08) },
  ];

  if (data.eventType === "Hackathon") {
    categories[6].percentage = 12;
    categories[6].amount = Math.round(total * 0.12);
    categories[0].percentage = 18;
    categories[0].amount = Math.round(total * 0.18);
  }

  return { total, categories };
}

export function generateSponsorshipProposal(data: EventFormData) {
  return {
    title: `Sponsorship Proposal — ${data.eventName || data.eventType}`,
    organizer: data.organizerName || "Event Organizing Committee",
    college: data.collegeName || "Institution Name",
    sections: [
      {
        heading: "About the Event",
        content: `${data.eventName || data.eventType} is a ${data.duration} ${data.durationUnit.toLowerCase()} ${data.eventType.toLowerCase()} scheduled for ${data.eventDate || "TBD"}, expecting ${data.audienceSize} attendees. ${data.description || `This event aims to bring together students, professionals, and enthusiasts for an enriching experience in a ${data.venueType.toLowerCase()} setting.`}`,
      },
      {
        heading: "Why Sponsor?",
        content: `• Direct engagement with ${data.audienceSize} targeted attendees\n• Brand visibility across all event marketing channels\n• Opportunity for product demonstrations and talent scouting\n• Social media coverage and post-event brand mentions\n• Networking with industry professionals and academic leaders`,
      },
      {
        heading: "Sponsorship Tiers",
        content: `🥇 Title Sponsor — Logo on all materials, main stage branding, keynote mention, premium booth space\n🥈 Gold Sponsor — Logo placement, dedicated booth, social media features\n🥉 Silver Sponsor — Logo on select materials, shared booth, event mention\n🤝 Associate Sponsor — Logo on website and event program`,
      },
      {
        heading: "Deliverables",
        content: `• Pre-event: Logo on posters, emails, social media campaigns\n• During event: Stage banners, booth space, emcee mentions\n• Post-event: Thank-you social media post, event report inclusion, attendee database sharing (opt-in)`,
      },
      {
        heading: "Contact",
        content: `For sponsorship inquiries, please contact:\n${data.organizerName || "[Organizer Name]"}\n${data.organizerEmail || "[Email Address]"}\n${data.collegeName || "[Institution Name]"}`,
      },
    ],
  };
}

export function generateInvitations(data: EventFormData) {
  const eventName = data.eventName || data.eventType;
  const formal = `Dear [Recipient],

We have the distinguished pleasure of inviting you to ${eventName}, organized by ${data.collegeName || "[Institution Name]"}. 

This ${data.eventType.toLowerCase()} is scheduled for ${data.eventDate || "[Date]"} and will span ${data.duration} ${data.durationUnit.toLowerCase()}, hosted at our ${data.venueType.toLowerCase()}.

We anticipate an audience of ${data.audienceSize} participants and believe your presence would add immense value to the proceedings.

We would be honored by your gracious presence and participation.

Warm regards,
${data.organizerName || "[Organizer Name]"}
${data.collegeName || "[Institution Name]"}
${data.organizerEmail || "[Contact Email]"}`;

  const informal = `Hey there! 👋

We're super excited to invite you to ${eventName}! 🎉

📅 When: ${data.eventDate || "Coming soon!"}
⏱️ Duration: ${data.duration} ${data.durationUnit.toLowerCase()}
📍 Where: ${data.venueType}
👥 Expected crowd: ${data.audienceSize} awesome people

${data.description || `It's going to be an amazing ${data.eventType.toLowerCase()} with loads of fun, learning, and networking opportunities!`}

Don't miss out — save the date and spread the word!

Cheers,
${data.organizerName || "The Organizing Team"} ✨`;

  return { formal, informal };
}

export function generateSchedule(data: EventFormData) {
  const isMultiDay = data.durationUnit === "Days" || data.durationUnit === "Weeks";
  const durationNum = parseInt(data.duration) || 1;

  if (!isMultiDay || durationNum === 1) {
    return [
      {
        day: "Day 1",
        slots: [
          { time: "08:30 – 09:00", activity: "Registration & Welcome Kit Distribution", type: "logistics" },
          { time: "09:00 – 09:30", activity: "Inaugural Ceremony & Welcome Address", type: "ceremony" },
          { time: "09:30 – 10:30", activity: "Keynote Session", type: "session" },
          { time: "10:30 – 11:00", activity: "Networking Break & Refreshments", type: "break" },
          { time: "11:00 – 12:30", activity: "Main Session / Activity Block 1", type: "session" },
          { time: "12:30 – 13:30", activity: "Lunch Break", type: "break" },
          { time: "13:30 – 15:00", activity: "Main Session / Activity Block 2", type: "session" },
          { time: "15:00 – 15:30", activity: "Tea Break", type: "break" },
          { time: "15:30 – 16:30", activity: "Panel Discussion / Interactive Session", type: "session" },
          { time: "16:30 – 17:00", activity: "Closing Ceremony, Awards & Vote of Thanks", type: "ceremony" },
        ],
      },
    ];
  }

  const days = [];
  for (let i = 0; i < Math.min(durationNum, 5); i++) {
    days.push({
      day: `Day ${i + 1}`,
      slots: [
        { time: "09:00 – 09:30", activity: i === 0 ? "Inaugural Ceremony" : "Day Briefing", type: "ceremony" },
        { time: "09:30 – 11:00", activity: `Session Block ${i * 2 + 1}`, type: "session" },
        { time: "11:00 – 11:30", activity: "Break", type: "break" },
        { time: "11:30 – 13:00", activity: `Session Block ${i * 2 + 2}`, type: "session" },
        { time: "13:00 – 14:00", activity: "Lunch", type: "break" },
        { time: "14:00 – 15:30", activity: `Workshop / Activity ${i + 1}`, type: "session" },
        { time: "15:30 – 16:00", activity: "Break", type: "break" },
        { time: "16:00 – 17:00", activity: i === durationNum - 1 ? "Valedictory & Awards" : "Collaborative Activity", type: i === durationNum - 1 ? "ceremony" : "session" },
      ],
    });
  }
  return days;
}

export function generateRoles(data: EventFormData) {
  return [
    { role: "Event Coordinator", responsibilities: "Overall event management, timeline tracking, team coordination", count: 1 },
    { role: "Registration Lead", responsibilities: "Manage attendee check-in, badges, welcome kits", count: 2 },
    { role: "Technical Manager", responsibilities: "AV setup, live streaming, IT support, projector management", count: 2 },
    { role: "Hospitality Lead", responsibilities: "Catering coordination, refreshments, guest comfort", count: 2 },
    { role: "Marketing & PR", responsibilities: "Social media, photography, videography, press releases", count: 3 },
    { role: "Sponsorship Manager", responsibilities: "Sponsor coordination, deliverable tracking, booth setup", count: 1 },
    { role: "Logistics Coordinator", responsibilities: "Venue setup, transportation, equipment, signage", count: 2 },
    { role: "Stage Manager", responsibilities: "Schedule adherence, speaker coordination, emcee briefing", count: 1 },
    { role: "Finance Lead", responsibilities: "Budget tracking, vendor payments, expense documentation", count: 1 },
    { role: "Volunteer Coordinator", responsibilities: "Volunteer assignments, briefing, on-ground management", count: 1 },
  ];
}
