import { TimelineAnimate } from "../components/TimelineAnimate"
import { ExperienceCard, type ExperienceStep } from "../components/ExperienceCard"
import { Section } from "../components/Section"

const experienceSteps: ExperienceStep[] = [
  {
    id: "01",
    logo: "/logo/circle.jpeg",
    company: "Circle",
    role: "Software Engineer 2",
    period: "04/2026 - 09/2026, 6 months",
    location: "Remote, India",
    // status: { text: "Present", tone: "positive" },
    stack: ["AI workflows", "AI agents", "Reusable skills", "React", "Next.js", "Tailwind", "Zustand"],
    description: [
      "Created **AI workflows, reusable skills, and agents** to support frontend development.",
      "Built **responsive interfaces** for dashboards, developer tools, and payment workflows, including transfers, balances, and transactions.",
      "Contributed sample applications and developer tools for **Circle API integrations**, alongside internal tools for operations and customer support.",
      "Reviewed code and resolved frontend issues with attention to **usability, performance, and reliability**."
    ],
  },
  {
    id: "02",
    logo: "/logo/leapwallet.jpeg",
    company: "Leap Wallet",
    role: "Software Engineering Consultant",
    period: "07/2023 - 03/2026, 2 years 9 months",
    location: "Remote, India",
    stack: ["AI workflows", "AI agents", "Reusable skills", "Extension", "Expo", "Zustand", "Tailwind", "React", "React Native"],
    description: [
      "Increased the success rate of **initiated transactions from 92% to over 99%** by investigating failures and adding safeguards before submission.",
      "Integrated an aggregated mobile portfolio, **increasing user engagement by 20%**.",
      "Integrated end-to-end mobile testing, increasing coverage to **85% of critical journeys**.",
      "Reduced over-the-air update time **from two minutes to 30 seconds** and **production fix turnaround by 80%**.",
      "Built a custom chains flow that **cut release cycles by 80%**."
    ],
  },
  {
    id: "03",
    logo: "/logo/toothsi.jpeg",
    company: "MakeO (Toothsi)",
    role: "Software Development Engineer 3 (SDE 3)",
    period: "08/2020 - 06/2023, 2 years 11 months",
    location: "Remote, India",
    stack: ["Next.js", "Material Design", "React", "React Native", "Redux", "TypeScript"],
    description: [
      "Led a team of three frontend engineers to deliver **four production-ready apps in six months**, with **60% code reuse** and **load times under two seconds**. The website received **800K–1M visitors per month**.",
      "Integrated multiple payment providers and EMI options, increasing **payments by approximately 25%** by giving customers more ways to pay.",
      "Built CI/CD pipelines with Fastlane and GitHub Actions, reducing both developer time and elapsed build and deployment time **from around 90 minutes to 10 minutes**.",
      "Helped deliver the **Dubai rollout in one week** by adding language and currency support to the CMS and landing pages."
    ],
  },
  {
    id: "04",
    logo: "/logo/cryptocontrol.jpeg",
    company: "CryptoControl",
    role: "Frontend Engineer",
    period: "11/2018 - 07/2020, 1 year 9 months",
    location: "Mumbai, India",
    // status: { text: "Ongoing · Personal", tone: "accent" },
    stack: ["React", "React Native", "Redux", "TypeScript", "Electron", "Ionic"],
    description: [
      "Engineered **a real-time cryptocurrency analytics terminal** displaying live market data, news, alerts, arbitrage, portfolio, and sentiment insights for thousands of active users.",
      "Optimized rendering and API requests, cutting **dashboard load times by 40%** and using Web Workers to improve responsiveness with high data volumes.",
      "Integrated TradingView charting library and Elasticsearch-powered search, reducing **time-to-insight by 50%** and supporting **20+ technical indicators** for **3k+ premium users**."
    ],
  },
  {
    id: "05",
    logo: "/logo/efurtherance.jpeg",
    company: "Efurtherance",
    role: "Web Developer",
    period: "09/2017 - 09/2018, 1 year 1 month",
    location: "Mumbai, India",
    // status: { text: "Ongoing · Personal", tone: "accent" },
    stack: ["JavaScript", "jQuery", "HTML", "CSS", "Bootstrap"],
    description: [
      "Built **interactive e-learning modules** using HTML, CSS, jQuery, and JavaScript.",
      "Maintained and enhanced **online educational content** for better user experience.",
      "Developed solutions compatible with multiple browsers and platforms."
    ],
  },
]

export const WorkExperience = () => {
  return (
    <Section
      className="py-8 text-neutral-100 sm:py-16 lg:py-24"
      title={"Experience"} 
      eyebrow={"Experience building products and teams"}
    >
      <TimelineAnimate
        data={experienceSteps.map(({ id, ...step }) => ({
          index: id,
          content: <ExperienceCard {...step} />,
        }))}
      />
    </Section>
  )
}
