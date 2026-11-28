export interface SkillGroup {
  category: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend Engineering",
    skills: ["React", "Next.js", "React Native", "TypeScript", "JavaScript", "Tailwind CSS"]
  },
  {
    category: "Backend & APIs",
    skills: ["C#", "ASP.NET Core", "Node.js", "REST APIs", "Authentication & RBAC", "Python"]
  },
  {
    category: "Database & Storage",
    skills: ["SQL Server", "PostgreSQL", "MongoDB"]
  },
  {
    category: "Tools & Infrastructure",
    skills: ["Git", "Docker", "IIS"]
  },
  {
    category: "E-Commerce",
    skills: ["Shopify", "Liquid"]
  }
];
