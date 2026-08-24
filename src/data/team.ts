export type TeamMember = {
  name: string;
  role: string;
  focus: string;
  initials: string;
  photo: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Vikas Uniyal",
    role: "Founder · Full Stack Developer",
    focus: "Flutter apps and websites — React/Next.js, WordPress, and product delivery.",
    initials: "VU",
    photo: "/images/team/member-1.jpg",
  },
  {
    name: "Gaurav Parmar",
    role: "Flutter Developer · UI/UX",
    focus: "Mobile engineering with strong UI/UX — screens that feel native and clear.",
    initials: "GP",
    photo: "/images/team/member-2.jpg",
  },
  {
    name: "Ritik Bhatt",
    role: "Flutter Developer · UI/UX",
    focus: "Flutter builds with polished interfaces and thoughtful user flows.",
    initials: "RB",
    photo: "/images/team/member-3.jpg",
  },
  {
    name: "Nishank Sharma",
    role: "QA Automation Engineer",
    focus: "Automation testing, regression, and release quality for apps and web.",
    initials: "NS",
    photo: "/images/team/member-4.jpg",
  },
  {
    name: "Paid Ads Specialist",
    role: "Google Ads · Meta Ads",
    focus: "Campaign setup, tracking, creatives, and performance optimization.",
    initials: "ADS",
    photo: "/images/team/member-5.jpg",
  },
  {
    name: "Business Development Manager",
    role: "BDM · Lead Generation",
    focus: "Lead generation, lead handling, and keeping the client pipeline moving.",
    initials: "BDM",
    photo: "/images/team/member-6.jpg",
  },
];
