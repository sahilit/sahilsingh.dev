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
      "Created AI workflows, reusable skills, and agents to support frontend development.",
      "Build and maintain responsive frontend components for dashboards, developer tools, and payment workflows.",
      "Collaborate with Product and Design to implement user interfaces for core payment experiences such as transfers, balances, and transactions.",
      "Contribute to sample applications and developer tools that help customers integrate with Circle's APls.",
      "Support the development of internal tools used by operations and customer support teams.",
      "Participate in code reviews and incorporate feedback to improve code quality and consistency.",
      "Debug and resolve frontend issues, ensuring a smooth and reliable user experience.",
      "Learn and apply best practices in frontend development, performance optimization, and usability"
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
      "Created AI workflows, reusable skills, and agents for fintech and Web3 wallet development.",
      "Integrated Aggregated View across mobile, increasing user engagement by 20%.",
      "Rolled out Compass V2 and Leap V2 with redesigned modules, introducing scalable architecture.",
      "Increased transaction success from 92% to over 99% by implementing safeguards.",
      "Built in-app rating and feedback trigger, improving user ratings across platforms.",
      "Integrated E2E mobile testing tool, increasing test coverage to 85%.",
      "Implemented Watch Wallet feature, driving a 10% increase in daily active users.",
      "Redesigned critical user flows to improve transaction success rates.",
      "Deployed OTA updates via CodePush by reducing package size by 50%, cutting update time from 2 minutes to 30 seconds, and reducing production fix turnaround by 80%.",
      "Built Custom Chains flow to deliver new chains over the air, cutting release cycles by 80% and accelerating go-to-market for new chain campaigns.",
      "Implemented cross-platform Airdrops feature in extension and mobile apps, reducing user friction in campaign participation and improving adoption"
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
      "Integrated multi-vendor payment systems to support flexible checkout flows and EMI options, expanding the conversion funnel, and improving payment success rates by ~25%",
      "Implemented Fastlane CI/CD pipelines, reducing mobile build + deploy time from 1.5 hours to 10 minutes, enabling same-day hotfixes and 2x faster QA iteration cycles",
      "Delivered the Dubai market rollout in one week by adding multi-language and currency support to CMS and landing pages.",
      "Led a team of 3 frontend engineers to deliver 4 production apps within 6 months, achieving 60% code reuse and <2s load times through a shared component library and performance-first practices.",
      "Collaborated with cross-functional teams, including product managers and designers, to gather requirements and translate them into functional software applications.",
      "Conducted code reviews and mentored junior developers, fostering a culture of continuous learning and growth within the team."
    ],
  },
  {
    id: "04",
    logo: "/logo/cryptocontrol.jpeg",
    company: "CryptoControl",
    role: "Frontend Engineer",
    period: "11/2018 - 07/2020, 1 years 9 months",
    location: "Mumbai, India",
    // status: { text: "Ongoing · Personal", tone: "accent" },
    stack: ["React", "React Native", "Redux", "TypeScript", "Electron", "Ionic"],
    description: [
      "Engineered real-time cryptocurrency analytics terminal displaying live market data, news, alerts, arbitrage, portfolio, and sentiment insights for thousands of active users.",
      "Optimized data rendering and API request flows, cutting dashboard load times by 40% and improving UI responsiveness under high data volume using web workers.",
      "Integrated TradingView charting library and Elasticsearch-powered search, reducing time-to-insight by 50% and supporting 20+ technical indicators for 3k+ premium users."
    ],
  },
  {
    id: "05",
    logo: "/logo/efurtherance.jpeg",
    company: "Efurtherance",
    role: "Web Developer",
    period: "09/2017 - 09/2018, 1 years 1 months",
    location: "Mumbai, India",
    // status: { text: "Ongoing · Personal", tone: "accent" },
    stack: ["JavaScript", "jQuery", "HTML", "CSS", "Bootstrap"],
    description: [
      "Built interactive e-learning modules using HTML, CSS, jQuery, and JavaScript.",
      "Maintained and enhanced online educational content for better user experience.",
      "Developed cross-browser and cross-platform compatible solutions."
    ],
  },
]

export const WorkExperience = () => {
  return (
    <Section
      className="py-8 text-neutral-100 sm:py-16 lg:py-24"
      title={"Stacks & Experience"} 
      eyebrow={"Where I’m good and where I learned from"} 
      children={
        <TimelineAnimate
          data={experienceSteps.map(({ id, ...step }) => ({
            index: id,
            content: <ExperienceCard {...step} />,
          }))}
        />
      } 
    />
  )
}
