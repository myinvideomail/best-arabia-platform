import { imageFor } from "@/lib/site";

export type EventItem = {
  title: string;
  type: string;
  date: string;
  location: string;
  description: string;
  image: string;
};

export const events: EventItem[] = [
  {
    title: "Annual BEST Arabia Summit",
    type: "Investment Forum",
    date: "February 2027",
    location: "Jeddah-Makkah Region",
    description: "Flagship gathering for investment forums, trade exhibitions, country showcases, government roundtables, awards, and investor meetings.",
    image: imageFor("photo-1511578314322-379afb476865")
  },
  {
    title: "BEST Arabia Excellence Awards",
    type: "Awards",
    date: "February 2027",
    location: "Jeddah",
    description: "Recognizing excellence in investment, manufacturing, trade, logistics, innovation, entrepreneurship, digital transformation, tourism, agriculture, sustainability, and FDI attraction.",
    image: imageFor("photo-1494412651409-8963ce7935a7")
  },
  {
    title: "Golden Key Accelerator Demo Day",
    type: "Startup Demo Day",
    date: "February 2027",
    location: "Hybrid",
    description: "Graduation showcase for startups in AI, FinTech, AgriTech, HealthTech, EdTech, smart logistics, tourism technology, climate technology, and smart cities.",
    image: imageFor("photo-1500382017468-9049fed747ef")
  },
  {
    title: "Country in Focus Investor Forum",
    type: "Country Showcase",
    date: "Q2 2027",
    location: "Hybrid",
    description: "Monthly country-focused program featuring investment reports, trade opportunities, market analysis, government initiatives, success stories, and investor forums.",
    image: imageFor("photo-1521737604893-d14cc237f11d")
  }
];
