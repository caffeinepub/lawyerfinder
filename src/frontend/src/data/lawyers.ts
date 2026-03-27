export interface Lawyer {
  id: number;
  name: string;
  title: string;
  specializations: string[];
  location: string;
  rating: number;
  reviews: number;
  experience: number;
  bio: string;
}

export interface Insight {
  id: number;
  title: string;
  date: string;
  category: string;
  image: string;
}

export const lawyers: Lawyer[] = [
  {
    id: 1,
    name: "Aditi Sharma",
    title: "Senior Advocate",
    specializations: ["Family Law", "Divorce"],
    location: "New Delhi",
    rating: 4.9,
    reviews: 134,
    experience: 16,
    bio: "Aditi is a Senior Advocate at the Delhi High Court with 16 years of experience in family law and matrimonial disputes. She has resolved over 600 cases with a compassionate yet assertive approach.",
  },
  {
    id: 2,
    name: "Rajiv Menon",
    title: "Criminal Defense Advocate",
    specializations: ["Criminal Law", "Bail & Anticipatory Bail"],
    location: "Mumbai",
    rating: 4.8,
    reviews: 210,
    experience: 13,
    bio: "Rajiv practices at the Bombay High Court specializing in criminal defense, bail matters, and white-collar crime. He has successfully defended clients in over 450 high-profile cases.",
  },
  {
    id: 3,
    name: "Priya Nair",
    title: "Corporate Counsel",
    specializations: ["Corporate Law", "Mergers & Acquisitions"],
    location: "Bengaluru",
    rating: 4.7,
    reviews: 92,
    experience: 11,
    bio: "Priya advises startups and listed companies on M&A, venture capital, and corporate governance. She is a trusted counsel for over 50 tech startups in Bengaluru's ecosystem.",
  },
  {
    id: 4,
    name: "Arjun Kapoor",
    title: "Consumer & Injury Advocate",
    specializations: ["Consumer Law", "Motor Accident Claims"],
    location: "Chennai",
    rating: 4.9,
    reviews: 287,
    experience: 17,
    bio: "Arjun has recovered significant compensation for accident victims and consumers before the Madras High Court and National Consumer Forum. Known for his tenacious litigation style.",
  },
  {
    id: 5,
    name: "Fatima Sheikh",
    title: "Immigration & Visa Advocate",
    specializations: ["Immigration Law", "Overseas Employment"],
    location: "Hyderabad",
    rating: 4.6,
    reviews: 163,
    experience: 9,
    bio: "Fatima helps individuals and families navigate Indian immigration procedures, visa issues, and overseas employment disputes. She has assisted over 1,200 clients successfully.",
  },
  {
    id: 6,
    name: "Vikram Reddy",
    title: "Property & Real Estate Lawyer",
    specializations: ["Property Law", "RERA Disputes"],
    location: "Pune",
    rating: 4.8,
    reviews: 101,
    experience: 14,
    bio: "Vikram specializes in RERA disputes, title verification, and property acquisition. He has handled transactions worth over ₹500 crore and protected buyers from fraudulent developers.",
  },
  {
    id: 7,
    name: "Sunita Iyer",
    title: "Tax & Succession Advocate",
    specializations: ["Tax Law", "Will & Succession"],
    location: "Kolkata",
    rating: 4.7,
    reviews: 83,
    experience: 12,
    bio: "Sunita advises individuals and businesses on income tax, GST, and estate planning including wills and succession certificates before various tax tribunals and High Courts.",
  },
  {
    id: 8,
    name: "Manish Patel",
    title: "Labour & Employment Advocate",
    specializations: ["Employment Law", "Industrial Disputes"],
    location: "Ahmedabad",
    rating: 4.5,
    reviews: 147,
    experience: 10,
    bio: "Manish represents employees and employers in industrial disputes, termination matters, and labour court proceedings across Gujarat. Known for swift, result-oriented resolutions.",
  },
];

export const insights: Insight[] = [
  {
    id: 1,
    title: "What to Do After a Road Accident in India: A Legal Guide",
    date: "March 15, 2026",
    category: "Motor Accident",
    image: "/assets/generated/article-car-accident.dim_400x240.jpg",
  },
  {
    id: 2,
    title: "Understanding Your Rights in a Matrimonial Dispute",
    date: "March 10, 2026",
    category: "Family Law",
    image: "/assets/generated/article-divorce.dim_400x240.jpg",
  },
  {
    id: 3,
    title: "How to Register a Startup in India: Legal Checklist",
    date: "March 5, 2026",
    category: "Corporate Law",
    image: "/assets/generated/article-business.dim_400x240.jpg",
  },
];

export const practiceAreas = [
  { label: "Family Law", icon: "👨‍👩‍👧", specialization: "Family Law" },
  { label: "Criminal Law", icon: "🔒", specialization: "Criminal Law" },
  { label: "Property Law", icon: "🏠", specialization: "Property Law" },
  { label: "Corporate Law", icon: "🏢", specialization: "Corporate Law" },
  { label: "Consumer Law", icon: "⚖️", specialization: "Consumer Law" },
  { label: "Tax Law", icon: "📋", specialization: "Tax Law" },
];
