export interface ResumeData {
    name: string;
    email: string;
    targetRole: string;
    skills: string[];
    experience: {
        company: string;
        role: string;
        duration: string;
        achievements: string[];
    }[];
}

export class ResumeBuilder {
    public static generateResumeText(data: ResumeData): string {
        const skillsHeader = "PROFESSIONAL SKILLS\n" + "-".repeat(20);
        const skillsList = data.skills.join(" | ");

        const experienceHeader = "PROFESSIONAL EXPERIENCE\n" + "-".repeat(20);
        const experienceBody = data.experience.map(exp => `
${exp.role.toUpperCase()} | ${exp.company}
${exp.duration}
${exp.achievements.map(a => `• ${a}`).join("\n")}
        `).join("\n");

        return `
${data.name.toUpperCase()}
${data.email} | Target: ${data.targetRole}

${skillsHeader}
${skillsList}

${experienceHeader}
${experienceBody}

ATS OPTIMIZATION SUMMARY:
- Keywords identified: ${data.skills.slice(0, 5).join(", ")}
- Structure: Standard Chronological (ATS-Friendly)
- Impact focus: Quantified achievements included.
        `.trim();
    }

    public static async suggestOptimizations(currentResume: string, targetJobDescription: string): Promise<string> {
        // In a real app, this would use an LLM to compare and suggest specific keyword additions.
        return "SUGGESTED OPTIMIZATIONS:\n1. Add more context to your role at your last company.\n2. Include metrics like 'increased efficiency by X%'.\n3. Use standard section headers like 'Work Experience' instead of 'Career Journey'.";
    }
}
