export type AboutMeItem = {
  title: string;
  content: string[];
  bold: string[];
};

export type SkillItem = {
  name: string;
  img: string;
};

export type ProjectSkillGroups = {
  Frontend: SkillItem[];
  StateManagement: SkillItem[];
  Deployment: SkillItem[];
  Tools: SkillItem[];
};

export type ProjectDetailBlock = {
  title: string;
  content: string[];
};

export type TroubleshootingItem = {
  title: string;
  problem: string;
  cause: string;
  solution: string;
};

export type Project = {
  title: string;
  content: string;
  projectFunction: string[];
  projectGoal: string;
  projectOverview: string;
  detailContent: ProjectDetailBlock[];
  troubleshooting: TroubleshootingItem[];
  team: string;
  role: string;
  period: string;
  imgUrl: string;
  img: number | string | null;
  link: string | null;
  github: string;
  skills: ProjectSkillGroups;
  isVertical?: boolean;
};

export type education = {
  title: string;
  subtitle: string;
  period: string;
  content: string[];
};

export type Data = {
  aboutMe: AboutMeItem[];
  skills: ProjectSkillGroups;
  projects: Project[];
  education: education[];
};

export type SectionMenu = "home" | "about" | "skill" | "project" | "education" | "contact";
