import { NextResponse } from "next/server";
import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HF_ACCESS_TOKEN);

/**
 * POST /api/resume-analyze
 * Body: { resumeText: string, targetRole?: string }
 *
 * Uses AI to generate a real ATS analysis of the provided resume text.
 */
export async function POST(req: Request) {
    try {
        const { resumeText, targetRole = "Software Engineer" } = await req.json();

        if (!resumeText || resumeText.trim().length < 50) {
            return NextResponse.json({ error: "Resume text too short. Please upload a valid resume." }, { status: 400 });
        }

        // ---------------------------------------------------------------
        // Step 1: Use AI to analyse the resume
        // ---------------------------------------------------------------
        const systemPrompt = `You are an expert ATS (Applicant Tracking System) and career coach. 
Analyse the provided resume text for the role: ${targetRole}.

Respond ONLY with valid JSON in this exact structure (no markdown, no code blocks):
{
  "atsScore": <number 0-100>,
  "strengths": [<string>, <string>, <string>],
  "gaps": [<string>, <string>, <string>],
  "suggestions": [<string>, <string>, <string>],
  "keywordsFound": [<array of technical skills/keywords detected in resume>],
  "keywordsMissing": [<array of important keywords for ${targetRole} not found in resume>],
  "roleFit": <number 0-100>,
  "summary": "<one sentence overall assessment>"
}`;

        let analysis: any = null;

        if (process.env.HF_ACCESS_TOKEN) {
            try {
                const response = await hf.chatCompletion({
                    model: "meta-llama/Meta-Llama-3-8B-Instruct",
                    messages: [
                        { role: "system", content: systemPrompt },
                        { role: "user", content: `Analyse this resume:\n\n${resumeText.slice(0, 3000)}` }
                    ],
                    max_tokens: 800,
                    temperature: 0.3,
                });

                const raw = response.choices[0].message.content || "";
                // Extract JSON safely
                const jsonMatch = raw.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    analysis = JSON.parse(jsonMatch[0]);
                }
            } catch (aiErr) {
                console.warn("AI analysis failed, falling back to heuristic analysis:", aiErr);
            }
        }

        // ---------------------------------------------------------------
        // Step 2: Fallback — heuristic analysis when HF is not available
        // ---------------------------------------------------------------
        if (!analysis) {
            analysis = heuristicAnalysis(resumeText, targetRole);
        }

        // Clamp score
        analysis.atsScore = Math.max(0, Math.min(100, analysis.atsScore ?? 70));

        return NextResponse.json({ analysis, resumeText });

    } catch (error: any) {
        console.error("Resume Analyze API Error:", error);
        return NextResponse.json({ error: "Failed to analyze resume" }, { status: 500 });
    }
}

// ---------------------------------------------------------------------------
// Heuristic analysis (when AI is unavailable or quota exceeded)
// ---------------------------------------------------------------------------
function heuristicAnalysis(text: string, role: string) {
    const lower = text.toLowerCase();
    const words = text.split(/\s+/);
    const wordCount = words.length;

    const techKeywords = {
        "Software Engineer": ["react", "node.js", "typescript", "javascript", "python", "java", "sql", "git", "api", "docker", "kubernetes", "ci/cd", "aws", "microservices", "agile"],
        "Product Manager": ["roadmap", "stakeholder", "kpi", "user stories", "agile", "scrum", "a/b test", "metrics", "ux", "strategy", "prioritization"],
        "UX Designer": ["figma", "sketch", "wireframe", "prototype", "user research", "usability", "design system", "a/b testing", "persona"],
    };

    const relevantKeywords = techKeywords[role as keyof typeof techKeywords] || techKeywords["Software Engineer"];
    const found = relevantKeywords.filter(k => lower.includes(k));
    const missing = relevantKeywords.filter(k => !lower.includes(k));

    const hasMetrics = /\d+%|\$[\d,]+|\d+x/.test(text);
    const hasActionVerbs = /(built|led|designed|improved|reduced|increased|managed|developed|architected)/i.test(text);
    const sections = ["experience", "education", "skills", "projects"].filter(s => lower.includes(s));

    let score = 50;
    score += found.length * 3;
    if (hasMetrics) score += 10;
    if (hasActionVerbs) score += 8;
    score += sections.length * 5;
    if (wordCount > 400) score += 5;
    score = Math.min(95, score);

    return {
        atsScore: score,
        strengths: [
            hasMetrics ? "Quantified achievements with metrics (%, $, multipliers)" : "Resume has content for analysis",
            found.length > 5 ? `Strong keyword coverage: ${found.slice(0, 3).join(", ")}` : "Technical skills detected",
            sections.length >= 3 ? "Proper resume sections (Experience, Education, Skills)" : "Core sections present",
        ],
        gaps: [
            !hasMetrics ? "Missing quantified metrics — add numbers to show impact" : "Some bullet points could be more specific",
            missing.length > 3 ? `Missing key skills for ${role}: ${missing.slice(0, 3).join(", ")}` : "A few niche keywords missing",
            wordCount < 300 ? "Resume may be too brief — aim for 400-600 words" : "Consider tailoring more specifically to the target role",
        ],
        suggestions: [
            `Add 2-3 metrics per role (e.g., 'improved performance by 40%', 'served 10K+ users')`,
            `Include missing keywords: ${missing.slice(0, 3).join(", ")} to improve ATS ranking`,
            "Use strong action verbs at the start of each bullet: Led, Built, Designed, Scaled",
        ],
        keywordsFound: found.map(k => k.charAt(0).toUpperCase() + k.slice(1)),
        keywordsMissing: missing.slice(0, 6).map(k => k.charAt(0).toUpperCase() + k.slice(1)),
        roleFit: Math.round(score * 0.9),
        summary: `Your resume scores ${score}/100 for ATS compatibility for a ${role} role. ${hasMetrics ? "Good use of metrics." : "Adding metrics will significantly improve your score."}`,
    };
}
