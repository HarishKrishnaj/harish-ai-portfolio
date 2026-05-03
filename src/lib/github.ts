const GITHUB_USERNAME = "HarishKrishnaj";
const LINKEDIN_PROFILE =
  "https://www.linkedin.com/in/harish-krishna-j-20365a235?utm_source=share_via&utm_content=profile&utm_medium=member_ios";
const EMAIL_ADDRESS = "zamasuvr46@gmail.com";

type GitHubProfileResponse = {
  avatar_url: string;
  bio: string | null;
  created_at: string;
  followers: number;
  following: number;
  html_url: string;
  location: string | null;
  login: string;
  name: string | null;
  public_repos: number;
};

type GitHubRepositoryResponse = {
  description: string | null;
  fork: boolean;
  forks_count: number;
  homepage: string | null;
  html_url: string;
  language: string | null;
  name: string;
  pushed_at: string;
  stargazers_count: number;
};

export type PortfolioProfile = {
  avatarUrl: string;
  bio: string;
  createdAt: string;
  followers: number;
  following: number;
  githubUrl: string;
  linkedinUrl: string;
  location: string;
  login: string;
  name: string;
  publicRepos: number;
};

export type FeaturedProject = {
  bullets: string[];
  category: string;
  demoLabel?: string;
  demoUrl?: string;
  description: string;
  language: string;
  repoLabel: string;
  repoUrl: string;
  stack: string[];
  stars: number;
  title: string;
  updatedAt: string;
};

export type RecentRepository = {
  description: string;
  homepage: string | null;
  language: string;
  name: string;
  repoUrl: string;
  stars: number;
  updatedAt: string;
};

export type LanguageStat = {
  count: number;
  name: string;
};

export const narrativeHighlights = [
  {
    title: "AI-first by intent",
    text: "The public GitHub bio, profile README, and LinkedIn positioning all point to a builder centered on LLM apps, agents, RAG, and automation.",
  },
  {
    title: "Applied projects over toy demos",
    text: "The strongest work spans civic tech, AI workflow automation, educational tooling, and NLP systems with clear real-world use cases.",
  },
  {
    title: "Learning in public",
    text: "Both profiles show a habit of documenting the journey, sharing experiments, and staying active in builder and AI communities.",
  },
] as const;

export const focusAreas = [
  {
    title: "LLM Systems",
    text: "Building retrieval-aware assistants, prompt workflows, and agent behaviors that connect model output to useful action.",
    points: ["RAG pipelines", "Tool-calling agents", "Prompt orchestration"],
  },
  {
    title: "Automation That Ships",
    text: "Using n8n, APIs, and lean product thinking to turn repetitive workflows into reusable systems.",
    points: ["n8n automation", "Vector knowledge bases", "Workflow design"],
  },
  {
    title: "Products With Purpose",
    text: "Blending AI with civic tech, mobile experiences, and educational interfaces that solve practical problems.",
    points: ["Civic engagement", "Interactive learning", "Cross-platform thinking"],
  },
] as const;

export const journeyMilestones = [
  {
    period: "2023 - 2027",
    title: "B.Tech in AI & Data Science",
    detail:
      "Currently in the pre-final year at Sethu Institute of Technology, building hands-on AI projects alongside the academic foundation.",
  },
  {
    period: "Current profile signal",
    title: "Aspiring AI Engineer",
    detail:
      "Public-facing work consistently emphasizes LLMs, agents, RAG, automation, and clear technical storytelling.",
  },
  {
    period: "Open now",
    title: "Internship-ready",
    detail:
      "Actively positioning for AI Engineer, Machine Learning, and Applied AI internship opportunities.",
  },
] as const;

export const explorationThemes = [
  {
    title: "Safety-oriented AI systems",
    text: "Exploring ideas like AI fire detection and LLM-guided evacuation support where perception and decision-making meet.",
  },
  {
    title: "Knowledge workflows",
    text: "Turning documents, PDFs, and datasets into searchable RAG-ready systems with vector storage and automation.",
  },
  {
    title: "Interactive explainers",
    text: "Packaging AI concepts into demos, games, and visual experiences that make technical ideas easier to understand.",
  },
] as const;

export const achievements = [
  {
    title: "Best Creator Award 2025",
    detail:
      "Recognized on LinkedIn for standout creator energy and consistent public sharing around AI, building, and learning.",
  },
  {
    title: "3rd Place in a Recent GDG Madurai Hackathon",
    detail:
      "Placed third in a recent hackathon run by Google Developers Groups Madurai, reflecting strong applied problem-solving in a competitive build setting.",
  },
  {
    title: "Heartbeat Hero Award",
    detail:
      "Received the Heartbeat Hero Award from the college department for active contribution, energy, and impact in the community.",
  },
] as const;

export const socials = [
  {
    label: "GitHub",
    href: `https://github.com/${GITHUB_USERNAME}`,
  },
  {
    label: "LinkedIn",
    href: LINKEDIN_PROFILE,
  },
  {
    label: "Gmail",
    href: `mailto:${EMAIL_ADDRESS}`,
  },
] as const;

export const contactDetails = [
  {
    label: "Email",
    value: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
  },
  {
    label: "LinkedIn",
    value: "harish-krishna-j-20365a235",
    href: LINKEDIN_PROFILE,
  },
  {
    label: "GitHub",
    value: GITHUB_USERNAME,
    href: `https://github.com/${GITHUB_USERNAME}`,
  },
] as const;

type ProjectBlueprint = {
  bullets: string[];
  category: string;
  demoLabel?: string;
  demoUrl?: string;
  description: string;
  fallbackLanguage: string;
  repoLabel: string;
  repoName: string;
  repoUrl: string;
  stack: string[];
  title: string;
};

const featuredProjectBlueprints: ProjectBlueprint[] = [
  {
    title: "Madurai Makkal Connect",
    category: "Civic Tech / Mobile AI",
    description:
      "An AI-powered civic engagement app that helps citizens report waste, verify disposal, and earn eco-rewards through a single mobile workflow.",
    bullets: [
      "Cross-platform React Native experience for Android and iOS",
      "Geo-verification, AI validation, and fraud-resistance baked into the reporting flow",
      "Gamifies cleaner neighborhoods with rewards and accountability",
    ],
    stack: ["React Native", "Supabase", "AI Validation"],
    repoName: "Madurai-makkal-app",
    repoUrl: "https://github.com/HarishKrishnaj/Madurai-makkal-app",
    repoLabel: "Source code",
    demoUrl: "https://hackathon-two-ebon.vercel.app",
    demoLabel: "Live concept",
    fallbackLanguage: "TypeScript",
  },
  {
    title: "Agent Forge",
    category: "Interactive AI Education",
    description:
      "A playable browser game that teaches how model families, training tradeoffs, and AI operations work through an interactive format.",
    bullets: [
      "Turns model-ops learning into something visual and hands-on",
      "Built with deterministic hooks for testing and repeatable verification",
      "Shows a strong instinct for explaining complex AI concepts simply",
    ],
    stack: ["JavaScript", "Canvas", "Game Systems"],
    repoName: "agent-forge-model-training-game",
    repoUrl: "https://github.com/HarishKrishnaj/agent-forge-model-training-game",
    repoLabel: "GitHub repo",
    demoUrl: "https://agent-forge-model-training-game.vercel.app",
    demoLabel: "Live game",
    fallbackLanguage: "JavaScript",
  },
  {
    title: "AI Knowledge Base Builder",
    category: "RAG / Automation",
    description:
      "An n8n-based workflow that ingests documents, chunks content, generates embeddings, and stores everything in a vector database for semantic retrieval.",
    bullets: [
      "Designed as an end-to-end RAG pipeline rather than a single script",
      "Combines document processing, embeddings, and vector search",
      "A practical foundation for chatbots and internal knowledge tools",
    ],
    stack: ["n8n", "OpenAI Embeddings", "Vector DB"],
    repoName: "n8n-Vector-Knowledge-bse",
    repoUrl: "https://github.com/HarishKrishnaj/n8n-Vector-Knowledge-bse",
    repoLabel: "Workflow repo",
    fallbackLanguage: "Automation",
  },
  {
    title: "SMS Spam Classification",
    category: "NLP / Machine Learning",
    description:
      "A classic text classification project using TF-IDF and logistic regression to separate spam from legitimate SMS traffic.",
    bullets: [
      "Covers preprocessing, vectorization, training, and model evaluation",
      "Shows comfort with practical NLP foundations beyond GenAI workflows",
      "Useful as a stepping stone toward more advanced applied ML systems",
    ],
    stack: ["Python", "Scikit-learn", "TF-IDF"],
    repoName: "spam-ham-classification",
    repoUrl: "https://github.com/HarishKrishnaj/spam-ham-classification",
    repoLabel: "Notebook repo",
    fallbackLanguage: "Python",
  },
];

const fallbackProfile: PortfolioProfile = {
  avatarUrl: "https://avatars.githubusercontent.com/u/85468753?v=4",
  bio: "Exploring the intersection of AI, automation, and creativity. Learning, building, and documenting the journey one project at a time.",
  createdAt: "2021-06-07T02:41:36Z",
  followers: 17,
  following: 15,
  githubUrl: `https://github.com/${GITHUB_USERNAME}`,
  linkedinUrl: LINKEDIN_PROFILE,
  location: "India",
  login: GITHUB_USERNAME,
  name: "Harish Krishna J",
  publicRepos: 20,
};

const fallbackRepositories: RecentRepository[] = [
  {
    name: "agent-forge-model-training-game",
    description: "Playable educational AI model training game.",
    homepage: "https://agent-forge-model-training-game.vercel.app",
    language: "JavaScript",
    repoUrl: "https://github.com/HarishKrishnaj/agent-forge-model-training-game",
    stars: 1,
    updatedAt: "2026-03-15T13:55:52Z",
  },
  {
    name: "Madurai-makkal-app",
    description: "AI-powered civic engagement and smart waste intelligence platform.",
    homepage: "https://hackathon-two-ebon.vercel.app",
    language: "TypeScript",
    repoUrl: "https://github.com/HarishKrishnaj/Madurai-makkal-app",
    stars: 0,
    updatedAt: "2026-03-01T12:46:53Z",
  },
  {
    name: "n8n-Vector-Knowledge-bse",
    description: "End-to-end AI knowledge base automation for RAG pipelines.",
    homepage: null,
    language: "Automation",
    repoUrl: "https://github.com/HarishKrishnaj/n8n-Vector-Knowledge-bse",
    stars: 1,
    updatedAt: "2026-01-13T12:18:11Z",
  },
  {
    name: "spam-ham-classification",
    description: "SMS spam filtering with TF-IDF and logistic regression.",
    homepage: null,
    language: "Python",
    repoUrl: "https://github.com/HarishKrishnaj/spam-ham-classification",
    stars: 0,
    updatedAt: "2026-01-08T10:38:16Z",
  },
];

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
      },
      next: {
        revalidate: 3600,
      },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function mapProfile(profile: GitHubProfileResponse): PortfolioProfile {
  return {
    avatarUrl: profile.avatar_url,
    bio: profile.bio ?? fallbackProfile.bio,
    createdAt: profile.created_at,
    followers: profile.followers,
    following: profile.following,
    githubUrl: profile.html_url,
    linkedinUrl: LINKEDIN_PROFILE,
    location: profile.location ?? fallbackProfile.location,
    login: profile.login,
    name: profile.name ?? fallbackProfile.name,
    publicRepos: profile.public_repos,
  };
}

function mapRepository(repository: GitHubRepositoryResponse): RecentRepository {
  return {
    name: repository.name,
    description: repository.description ?? "Public project from the GitHub portfolio.",
    homepage: repository.homepage,
    language: repository.language ?? "Mixed",
    repoUrl: repository.html_url,
    stars: repository.stargazers_count,
    updatedAt: repository.pushed_at,
  };
}

function buildLanguageBreakdown(repositories: RecentRepository[]): LanguageStat[] {
  const languageCounts = new Map<string, number>();

  repositories.forEach((repository) => {
    const language = repository.language.trim();

    if (!language || language === "Mixed") {
      return;
    }

    languageCounts.set(language, (languageCounts.get(language) ?? 0) + 1);
  });

  return [...languageCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((left, right) => right.count - left.count || left.name.localeCompare(right.name));
}

function buildFeaturedProjects(repositories: RecentRepository[]): FeaturedProject[] {
  const repositoryLookup = new Map(
    repositories.map((repository) => [repository.name, repository]),
  );

  return featuredProjectBlueprints.map((blueprint) => {
    const repository = repositoryLookup.get(blueprint.repoName);

    return {
      bullets: blueprint.bullets,
      category: blueprint.category,
      demoLabel: blueprint.demoLabel,
      demoUrl: blueprint.demoUrl,
      description: blueprint.description,
      language: repository?.language ?? blueprint.fallbackLanguage,
      repoLabel: blueprint.repoLabel,
      repoUrl: repository?.repoUrl ?? blueprint.repoUrl,
      stack: blueprint.stack,
      stars: repository?.stars ?? 0,
      title: blueprint.title,
      updatedAt: repository?.updatedAt ?? fallbackRepositories[0].updatedAt,
    };
  });
}

function sortRecentRepositories(repositories: RecentRepository[]): RecentRepository[] {
  return [...repositories]
    .sort(
      (left, right) =>
        new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime(),
    )
    .slice(0, 4);
}

export async function getPortfolioData() {
  const [profileResponse, repositoriesResponse] = await Promise.all([
    fetchJson<GitHubProfileResponse>(`https://api.github.com/users/${GITHUB_USERNAME}`),
    fetchJson<GitHubRepositoryResponse[]>(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
    ),
  ]);

  const profile = profileResponse ? mapProfile(profileResponse) : fallbackProfile;

  const repositories = repositoriesResponse
    ? repositoriesResponse.filter((repository) => !repository.fork).map(mapRepository)
    : fallbackRepositories;

  const recentRepositories = sortRecentRepositories(repositories);
  const languageBreakdown = buildLanguageBreakdown(repositories).slice(0, 5);
  const featuredProjects = buildFeaturedProjects(repositories);

  const metrics = {
    activeLanguages: languageBreakdown.length,
    followers: profile.followers,
    publicRepos: profile.publicRepos,
    yearsOnGitHub: new Date().getFullYear() - new Date(profile.createdAt).getFullYear(),
  };

  return {
    featuredProjects,
    languageBreakdown,
    metrics,
    profile,
    recentRepositories,
  };
}
