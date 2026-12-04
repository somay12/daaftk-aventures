export type Leader = {
  name: string;
  role: string;
  bio: string;
  initials: string;
  photo?: string | null;
};

export const LEADERS: Leader[] = [
  {
    name: "Akshay Khandelwal",
    role: "Founder & Director",
    bio: "Leads DAAFK Ventures with a vision for simplifying e-commerce operations and helping brands scale across marketplaces with technology and execution.",
    initials: "AK",
    photo: null,
  },
  {
    name: "Falit Upadhyay",
    role: "Co-Founder & Director",
    bio: "Drives marketplace growth strategy and client partnerships, bringing hands-on e-commerce expertise to help brands improve performance and reach.",
    initials: "FU",
    photo: null,
  },
  {
    name: "Vikash Dhakad",
    role: "Operations Director",
    bio: "Oversees day-to-day operations and client delivery, ensuring reliable execution, process discipline, and consistent outcomes for e-commerce partners.",
    initials: "VD",
    photo: null,
  },
];
