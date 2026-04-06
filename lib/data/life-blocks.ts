export interface LifeBlock {
  height: string
  startDate: string
  endDate?: string
  event: string
  subtitle?: string
  description: string
  relatedProjects: string[]
  icon:
    | "sparkles"
    | "graduation"
    | "briefcase"
    | "book"
    | "code"
    | "trophy"
    | "rocket"
}

export const lifeBlocks: Record<string, LifeBlock> = {
  "19980405": {
    height: "#19980405",
    startDate: "1998-04-05",
    event: "Birth",
    description: "The beginning of the chain. Genesis block minted.",
    relatedProjects: [],
    icon: "sparkles",
  },
  "20140302": {
    height: "#20140302",
    startDate: "2014-03-02",
    event: "High School",
    subtitle: "Tourism High School · Tourism English Interpretation",
    description:
      "Entered a specialized high school focused on tourism and English interpretation.",
    relatedProjects: [],
    icon: "graduation",
  },
  "20171220": {
    height: "#20171220",
    startDate: "2017-12-20",
    endDate: "2020-10-30",
    event: "First Job",
    subtitle: "Samgu Trading · Export Specialist",
    description:
      "Joined a trading company specializing in exports. First experience in a professional work environment.",
    relatedProjects: [],
    icon: "briefcase",
  },
  "20200302": {
    height: "#20200302",
    startDate: "2020-03-02",
    endDate: "2025-02-21",
    event: "University",
    subtitle: "Entrepreneurship · IT Engineering (Double Major)",
    description:
      "Pursued a double major in Entrepreneurship and IT Engineering. Building the technical foundation for a developer career.",
    relatedProjects: [],
    icon: "book",
  },
  "20230222": {
    height: "#20230222",
    startDate: "2023-02-22",
    endDate: "2023-12-05",
    event: "Blockchain Academy",
    subtitle: "Blockchain Development Bootcamp",
    description:
      "Intensive blockchain development bootcamp. Deep dive into Solidity, smart contract architecture, and dApp development.",
    relatedProjects: [],
    icon: "code",
  },
  "20230731": {
    height: "#20230731",
    startDate: "2023-07-31",
    event: "First Blockchain Hackathon",
    subtitle: "SWF Seoul",
    description:
      "First competitive blockchain hackathon experience. The thrill of shipping a prototype under pressure.",
    relatedProjects: [],
    icon: "trophy",
  },
  "20240601": {
    height: "#20240601",
    startDate: "2024-06-01",
    event: "First Freelance Project",
    description:
      "Started taking freelance blockchain development work. Building dApps and smart contracts for clients.",
    relatedProjects: [],
    icon: "rocket",
  },
  "20250306": {
    height: "#20250306",
    startDate: "2025-03-06",
    event: "Blockchain at Yonsei",
    description:
      "Joined the Yonsei University Blockchain Society as a member of the development team.",
    relatedProjects: [],
    icon: "book",
  },
  "20250221": {
    height: "#20250221",
    startDate: "2025-02-21",
    event: "University Graduation",
    description:
      "Completed university studies and graduated. Preparing for a broader career as a developer with the knowledge gained.",
    relatedProjects: [],
    icon: "book",
  },
}

export type TimelineRow =
  | { type: "single"; blockId: string }
  | { type: "fork" }
  | { type: "branch-event"; blockId: string }
  | { type: "main-event"; blockId: string }
  | { type: "merge"; label: string }

export const timelineLayout: TimelineRow[] = [
  { type: "single", blockId: "19980405" },
  { type: "single", blockId: "20140302" },
  // Fork 1: First Job + University 기간 겹침 (2020-03 ~ 2020-10)
  { type: "fork" },
  { type: "branch-event", blockId: "20171220" },  // First Job → 먼저 끝남 (branch)
  { type: "main-event", blockId: "20200302" },     // University → 계속됨 (main)
  { type: "merge", label: "First Job finalized" },
  // Fork 2: University + Academy 기간 겹침 (2023-02 ~ 2023-12)
  { type: "fork" },
  { type: "branch-event", blockId: "20230222" },   // Academy → 먼저 끝남 (branch)
  { type: "branch-event", blockId: "20230731" },   // Hackathon → Academy 기간 중 (branch)
  { type: "merge", label: "Academy finalized" },
  { type: "single", blockId: "20240601" },
  { type: "single", blockId: "20250221" },
  { type: "single", blockId: "20250306" },
]
