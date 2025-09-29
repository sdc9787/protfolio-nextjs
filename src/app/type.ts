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

export type ProjectOverview = {
  content: string;
  contentDetail: string[];
};

export type ProjectDetailBlock = {
  title: string;
  content: string[];
};

export type TroubleshootingItem = {
  title: string;
  content: string;
};

export type Project = {
  title: string;
  content: string;
  projectOverview: ProjectOverview;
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
};

export type education = {
  title: string;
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
