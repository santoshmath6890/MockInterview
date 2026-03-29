export interface GitHubRepo {
    id: number;
    name: string;
    fullName: string;
    description: string;
    language: string;
    stars: number;
    updatedAt: string;
    url: string;
}

export class GitHubService {
    /** 
     * In a production app, this would use an OAuth token to fetch real data.
     * For now, we simulate the retrieval of engineering projects.
     */
    static async getUserRepos(username: string): Promise<GitHubRepo[]> {
        // Mocking API delay
        await new Promise(resolve => setTimeout(resolve, 800));

        if (!username) return [];

        return [
            {
                id: 1,
                name: "ecommerce-microservices",
                fullName: `${username}/ecommerce-microservices`,
                description: "A scalable backend architecture using Node.js and RabbitMQ.",
                language: "TypeScript",
                stars: 12,
                updatedAt: new Date().toISOString(),
                url: "https://github.com/mock/repo1"
            },
            {
                id: 2,
                name: "react-dashboard-ai",
                fullName: `${username}/react-dashboard-ai`,
                description: "Real-time analytics dashboard with integrated AI insights.",
                language: "JavaScript",
                stars: 8,
                updatedAt: new Date().toISOString(),
                url: "https://github.com/mock/repo2"
            },
            {
                id: 3,
                name: "dsa-patterns-library",
                fullName: `${username}/dsa-patterns-library`,
                description: "Implementation of common algorithmic patterns for interview prep.",
                language: "C++",
                stars: 45,
                updatedAt: new Date().toISOString(),
                url: "https://github.com/mock/repo3"
            }
        ];
    }

    static async getRepoStructure(fullName: string): Promise<string[]> {
        // Return a mock file list for AI analysis
        return [
            "src/index.ts",
            "src/services/AuthService.ts",
            "src/models/User.ts",
            "package.json",
            "README.md",
            "docker-compose.yml"
        ];
    }
}
