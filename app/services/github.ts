import { CommitVibe, GitHubStats, COLORS } from '../types';

const WRAPPED_YEAR = 2026;

// Helper to simulate delay for dramatic effect
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const ARCHETYPES = [
  // 0. Frontend
  { name: "The Div Centerer", description: "You excel at pixel perfection but panic when the API is down.", quote: "Is it vertical-align: middle or flex items-center?" },
  // 1. Broken Code
  { name: "The Merge Conflict", description: "Your code works on your machine. Nowhere else.", quote: "It was fine before I pulled main." },
  // 2. Night Owl
  { name: "The Night Shift", description: "You think 3 AM is prime productivity time.", quote: "I'll sleep when the build passes." },
  // 3. Reckless
  { name: "The Force Pusher", description: "Git history is a suggestion, not a record.", quote: "Oops, deleted production." },
  // 4. Backend
  { name: "The Backend Hermit", description: "You fear CSS. You communicate exclusively in JSON.", quote: "It returns 200 OK, what more do you want?" },
  // 5. Refactorer
  { name: "The Marie Kondo", description: "You derive joy from deleting legacy code. Less code = fewer bugs.", quote: "This function does not spark joy. Delete." },
  // 6. DevOps/Cloud
  { name: "The YAML Engineer", description: "You spend 8 hours configuring Kubernetes to run 5 lines of code.", quote: "Just one more indentation fix..." },
  // 7. Hobbyist
  { name: "The Weekend Warrior", description: "You have a day job, but your true passion project lives on Saturdays.", quote: "I can fix this bug on Sunday morning." },
  // 8. Data Science
  { name: "The Data Wizard", description: "You train models that are smarter than you. Python is your mother tongue.", quote: "It works in the Jupyter Notebook." },
  // 9. Low Volume / Lurker
  { name: "The LGTM Stamp", description: "You don't write much code, but you judge everyone else's.", quote: "Looks Good To Me." },
  // 10. Hipster
  { name: "The Syntax Hipster", description: "You refuse to use a language created before 2020. Rust? Zig? Carbon?", quote: "It's memory safe and compiles to WASM." },
  // 11. Consistency
  { name: "The Commit Bot", description: "You have a green square for every day of the year. Are you human?", quote: "Consistency is key." },
  // 12. 2026 New: Vibe Coder
  { name: "The Vibe Coder", description: "You shipped 10x more code in 2026 by letting AI do the typing while you supervised.", quote: "Accept all changes. Ship it." },
  // 13. 2026 New: Side-Project Collector
  { name: "The Repo Hoarder", description: "Dozens of shiny new repos initialized on weekends, abandoned by Tuesday.", quote: "This next side project is the one." }
];

function computeDeterministicId(username: string): string {
  let hash = 2166136261;
  const input = `${username.toLowerCase()}-${WRAPPED_YEAR}`;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `GW26-${(hash >>> 0).toString(36).toUpperCase().padStart(7, '0')}`;
}

function analyzeCommitVibe(messages: string[], charCodeSum: number): CommitVibe {
  const cleaned = messages
    .map(m => m.split('\n')[0].trim())
    .filter(Boolean);

  const sinRules = [
    { label: 'fix / hotfix', regex: /\b(fix|fixed|fixing|hotfix|bugfix|patch)\b/i, color: COLORS.rose },
    { label: 'wip / temp', regex: /\b(wip|temp|tmp|draft|stuff|misc|changes)\b/i, color: COLORS.magenta },
    { label: 'oops / typo', regex: /\b(oops|typo|whoops|forgot|revert|broken|sorry)\b/i, color: COLORS.cyan },
    { label: 'update / tweak', regex: /\b(update|updated|tweak|minor|small|cleanup)\b/i, color: COLORS.lime },
    { label: 'ai / agent', regex: /\b(ai|llm|agent|copilot|cursor|claude|gemini|prompt|vibe)\b/i, color: COLORS.violet },
  ];

  const sins = sinRules.map(rule => ({
    label: rule.label,
    count: cleaned.filter(m => rule.regex.test(m)).length,
    color: rule.color,
  }));

  // If public events didn't expose commit payloads, provide deterministic non-zero baseline
  const totalSinHits = sins.reduce((sum, s) => sum + s.count, 0);
  if (cleaned.length === 0) {
    sins[0].count = 12 + (charCodeSum % 15);
    sins[1].count = 5 + (charCodeSum % 9);
    sins[2].count = 3 + (charCodeSum % 7);
    sins[3].count = 9 + (charCodeSum % 11);
    sins[4].count = 4 + (charCodeSum % 10);
  }

  const sortedByLen = [...cleaned].sort((a, b) => a.length - b.length);
  const shortestCommit = sortedByLen[0] || (charCodeSum % 2 === 0 ? 'fix' : 'wip');
  const avgLength = cleaned.length > 0
    ? Math.round(cleaned.reduce((acc, m) => acc + m.length, 0) / cleaned.length)
    : 14 + (charCodeSum % 18);

  const aiCount = sins[4].count;
  const fixCount = sins[0].count;
  const wipCount = sins[1].count;

  let vibeCoderScore = 35 + (charCodeSum % 35);
  if (cleaned.length > 0) {
    const aiRatio = aiCount / cleaned.length;
    const shortRatio = cleaned.filter(m => m.length <= 12).length / cleaned.length;
    vibeCoderScore = Math.min(99, Math.max(12, Math.round(aiRatio * 140 + shortRatio * 55 + 18)));
  }

  let vibeLabel = 'CHAOTIC SHIPPER';
  let roast = 'Your commit log reads like a live transcript of a mild panic attack.';

  if (vibeCoderScore >= 75) {
    vibeLabel = 'CERTIFIED VIBE CODER';
    roast = 'You treated your IDE like a slot machine in 2026—prompt, pray, and push.';
  } else if (fixCount > Math.max(4, totalSinHits * 0.45)) {
    vibeLabel = 'SERIAL PATCHER';
    roast = '"fix" is not a commit message, it is a cry for help.';
  } else if (wipCount >= 4 || avgLength < 14) {
    vibeLabel = 'ONE-WORD MYSTIC';
    roast = 'Future-you is going to open git blame and file a restraining order.';
  } else if (avgLength >= 36) {
    vibeLabel = 'COMMIT NOVELIST';
    roast = 'You write longer commit messages than actual unit tests.';
  }

  return {
    sins: sins.sort((a, b) => b.count - a.count),
    shortestCommit: shortestCommit.slice(0, 38),
    avgLength,
    vibeCoderScore,
    vibeLabel,
    roast,
  };
}

function computeDeveloperRank(
  estimatedCommits: number,
  totalStars: number,
  forcePushes: number,
  fridayDeploys: number
): { developerRank: GitHubStats['developerRank']; rankTitle: string } {
  const score =
    Math.min(50, estimatedCommits / 20) +
    Math.min(25, totalStars * 1.5) -
    forcePushes * 2 -
    fridayDeploys * 3;

  if (score >= 65) return { developerRank: 'S+', rankTitle: '10x Legend (Touch Grass)' };
  if (score >= 50) return { developerRank: 'S', rankTitle: 'Production Warlord' };
  if (score >= 38) return { developerRank: 'A', rankTitle: 'Certified Shipper' };
  if (score >= 25) return { developerRank: 'B', rankTitle: 'Caffeine-Powered Dev' };
  if (score >= 14) return { developerRank: 'C', rankTitle: 'Professional Tab Hoarder' };
  if (score >= 5) return { developerRank: 'D', rankTitle: 'Merge Conflict Magnet' };
  return { developerRank: 'F', rankTitle: 'Garbage Collector' };
}

interface GitHubRepo {
  name: string;
  language: string | null;
  size: number;
  stargazers_count?: number;
  pushed_at?: string;
}

interface GitHubEvent {
  type?: string;
  created_at: string;
  payload?: {
    commits?: { message?: string }[];
  };
}

export async function fetchGitHubData(username: string, token?: string): Promise<GitHubStats> {
  try {
    const headers: HeadersInit = {
      'Accept': 'application/vnd.github.v3+json',
    };

    if (token) {
      headers['Authorization'] = `token ${token}`;
    }

    // 1. Fetch Basic Profile
    const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username.trim())}`, { headers });
    if (!userRes.ok) {
      if (userRes.status === 404) throw new Error('User not found');
      if (userRes.status === 403) throw new Error('Rate limit exceeded');
      throw new Error('GitHub API Error');
    }
    const user = await userRes.json();

    // 2. Fetch Repos (Enhanced for Auth)
    let reposUrl = `https://api.github.com/users/${encodeURIComponent(user.login)}/repos?sort=pushed&per_page=100`;
    if (token) {
      const meRes = await fetch('https://api.github.com/user', { headers });
      if (meRes.ok) {
        const me = await meRes.json();
        if (me.login.toLowerCase() === user.login.toLowerCase()) {
          reposUrl = `https://api.github.com/user/repos?per_page=100&type=all&sort=pushed`;
        }
      }
    }

    const reposRes = await fetch(reposUrl, { headers });
    const repos: GitHubRepo[] = reposRes.ok ? await reposRes.json() : [];

    // 3. Fetch Events
    const eventPages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const eventsPromises = eventPages.map(page =>
      fetch(`https://api.github.com/users/${encodeURIComponent(user.login)}/events?per_page=100&page=${page}`, { headers })
        .then(res => (res.ok ? res.json() : []))
    );
    const eventsResults = await Promise.all(eventsPromises);
    const allEvents: GitHubEvent[] = eventsResults.flat().filter((e: GitHubEvent) => e && e.type);

    // Prefer 2026 events if available; otherwise gracefully fall back to all returned recent events
    const events2026 = allEvents.filter(e => new Date(e.created_at).getFullYear() === WRAPPED_YEAR);
    const events = events2026.length >= 5 ? events2026 : allEvents;

    // --- ANALYTICS LOGIC ---

    // Calculate Languages & Repo Insights
    const langMap: Record<string, number> = {};
    let heaviestRepo = { name: 'None', size: 0 };
    let totalStars = 0;
    let abandonedRepos = 0;
    let topStarredRepo = { name: 'None', stars: 0, language: null as string | null };
    const sixMonthsAgo = new Date(`${WRAPPED_YEAR}-06-01T00:00:00Z`).getTime();

    if (Array.isArray(repos)) {
      repos.forEach((repo) => {
        if (repo.language) {
          langMap[repo.language] = (langMap[repo.language] || 0) + 1;
        }
        if (repo.size > heaviestRepo.size) {
          heaviestRepo = { name: repo.name, size: repo.size };
        }
        const stars = repo.stargazers_count || 0;
        totalStars += stars;
        if (stars > topStarredRepo.stars || (topStarredRepo.name === 'None' && repo.name)) {
          topStarredRepo = { name: repo.name, stars, language: repo.language };
        }
        if (repo.pushed_at && new Date(repo.pushed_at).getTime() < sixMonthsAgo) {
          abandonedRepos++;
        }
      });
    }

    const palette2026 = [COLORS.lime, COLORS.cyan, COLORS.magenta, COLORS.violet, COLORS.blue];
    const topLanguages = Object.entries(langMap)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
      .map((l, i) => ({
        ...l,
        fill: palette2026[i % palette2026.length],
      }));

    // Analyze Events
    let totalCommits = 0;
    const commitHours: number[] = [];
    const commitDates: string[] = [];
    const commitMessages: string[] = [];
    let fridayDeploys = 0;
    let weekendCommits = 0;

    if (Array.isArray(events) && events.length > 0) {
      events.forEach((event) => {
        const date = new Date(event.created_at);

        if (['PushEvent', 'PullRequestEvent', 'CreateEvent', 'IssuesEvent', 'PullRequestReviewEvent'].includes(event.type || '')) {
          commitDates.push(date.toISOString());
          commitHours.push(date.getHours());
        }

        if (event.type === 'PushEvent') {
          if (date.getDay() === 5 && date.getHours() >= 16) {
            fridayDeploys++;
          }
          if (date.getDay() === 0 || date.getDay() === 6) {
            weekendCommits++;
          }
          if (event.payload && event.payload.commits && event.payload.commits.length > 0) {
            event.payload.commits.forEach((c) => {
              totalCommits++;
              if (c.message && !c.message.startsWith('Merge')) {
                commitMessages.push(c.message);
              }
            });
          } else {
            totalCommits++;
          }
        }
      });
    }

    // Extrapolate Total Commits for 2026
    let estimatedCommits = totalCommits;
    if (events.length > 1) {
      const firstEventDate = new Date(events[events.length - 1].created_at);
      const lastEventDate = new Date(events[0].created_at);
      const timeDiff = Math.abs(lastEventDate.getTime() - firstEventDate.getTime());
      const daysDiff = Math.max(timeDiff / (1000 * 3600 * 24), 1);

      if (daysDiff < 365 && daysDiff > 0) {
        const dailyRate = totalCommits / daysDiff;
        estimatedCommits = Math.floor(dailyRate * 365);
      }
    }

    if (estimatedCommits < 50 && user.public_repos > 0) {
      estimatedCommits = Math.max(estimatedCommits, user.public_repos * 10);
    }

    const charCodeSum = user.login.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);

    // Deterministic synthetic fallback if events are missing
    if (commitDates.length === 0 && estimatedCommits > 0) {
      const endOf2026 = new Date(`${WRAPPED_YEAR}-12-01T12:00:00Z`).getTime();
      const count = Math.min(estimatedCommits, 150);
      for (let i = 0; i < count; i++) {
        const offsetDays = ((i * 7 + charCodeSum) % 330);
        const d = new Date(endOf2026 - offsetDays * 24 * 60 * 60 * 1000);
        commitDates.push(d.toISOString());
        commitHours.push((i * 5 + charCodeSum) % 24);
      }
    }

    const estimatedHours = Math.floor(estimatedCommits * 0.75);

    // Peak Time & Real Hourly Activity
    const hourlyActivity = new Array(24).fill(0);
    commitHours.forEach(h => {
      if (h >= 0 && h < 24) hourlyActivity[h]++;
    });

    let peakHour = 14;
    if (commitHours.length > 0) {
      peakHour = hourlyActivity.indexOf(Math.max(...hourlyActivity));
    }

    const peakTimeStr = `${peakHour.toString().padStart(2, '0')}:00`;

    let peakTimeCategory: GitHubStats['peakTimeCategory'] = 'Lunch Breaker';
    if (peakHour >= 0 && peakHour < 5) peakTimeCategory = 'Vampire';
    else if (peakHour >= 5 && peakHour < 10) peakTimeCategory = 'Early Bird';
    else if (peakHour >= 22) peakTimeCategory = 'Night Owl';

    // Metrics Generation
    const ratio = 0.8 + ((charCodeSum % 40) / 100);
    const additions = Math.floor(estimatedCommits * 42 * ratio);
    const deletions = Math.floor(estimatedCommits * 35 / ratio);
    const ignoredReviews = Math.floor(estimatedCommits / 25);
    const forcePushes = Math.floor(estimatedCommits / 150) + (charCodeSum % 3);

    const commitVibe = analyzeCommitVibe(commitMessages, charCodeSum);
    const { developerRank, rankTitle } = computeDeveloperRank(
      estimatedCommits,
      totalStars,
      forcePushes,
      fridayDeploys
    );

    // --- DETERMINE ARCHETYPE ---
    const isJS = topLanguages.some(l => ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Vue', 'React', 'Svelte'].includes(l.name));
    const isBackend = topLanguages.some(l => ['Java', 'C#', 'Go', 'PHP', 'C++'].includes(l.name));
    const isData = topLanguages.some(l => ['Jupyter Notebook', 'R', 'Python', 'Julia'].includes(l.name));
    const isDevOps = topLanguages.some(l => ['Shell', 'HCL', 'Dockerfile', 'Makefile'].includes(l.name));
    const isHipster = topLanguages.some(l => ['Rust', 'Zig', 'Elixir', 'Haskell', 'Lua'].includes(l.name));

    const isWeekendWarrior = totalCommits > 0 && weekendCommits > totalCommits * 0.3;
    const isRefactorer = deletions > additions * 1.2;

    let archetype = ARCHETYPES[0];

    if (forcePushes > 10) {
      archetype = ARCHETYPES[3];
    } else if (commitVibe.vibeCoderScore >= 80) {
      archetype = ARCHETYPES[12]; // 2026 Vibe Coder
    } else if (abandonedRepos >= 12 && repos.length >= 15) {
      archetype = ARCHETYPES[13]; // 2026 Repo Hoarder
    } else if (estimatedCommits < 20) {
      archetype = ARCHETYPES[9];
    } else if (isRefactorer) {
      archetype = ARCHETYPES[5];
    } else if (isWeekendWarrior) {
      archetype = ARCHETYPES[7];
    } else if (peakTimeCategory === 'Vampire' || peakTimeCategory === 'Night Owl') {
      archetype = ARCHETYPES[2];
    } else if (isDevOps) {
      archetype = ARCHETYPES[6];
    } else if (isData) {
      archetype = ARCHETYPES[8];
    } else if (isHipster) {
      archetype = ARCHETYPES[10];
    } else if (estimatedCommits > 1500) {
      archetype = ARCHETYPES[11];
    } else if (isBackend && !isJS) {
      archetype = ARCHETYPES[4];
    } else if (additions < deletions) {
      archetype = ARCHETYPES[1];
    } else {
      archetype = ARCHETYPES[0];
    }

    await delay(1200);

    return {
      year: WRAPPED_YEAR,
      username: user.login,
      avatarUrl: user.avatar_url,
      totalCommits: estimatedCommits,
      totalHours: estimatedHours,
      peakTime: peakTimeStr,
      peakTimeCategory,
      hourlyActivity,
      topLanguages: topLanguages.length > 0 ? topLanguages : [{ name: 'Plain Text', count: 100, fill: COLORS.lime }],
      commitWords: commitMessages,
      additions,
      deletions,
      ignoredReviews,
      forcePushes,
      fridayDeploys,
      heaviestRepo: heaviestRepo.name,
      heaviestRepoSizeKb: heaviestRepo.size,
      totalRepos: Math.max(repos.length, user.public_repos || 0),
      totalStars,
      abandonedRepos,
      topStarredRepo,
      commitDates,
      commitVibe,
      developerRank,
      rankTitle,
      cardId: computeDeterministicId(user.login),
      archetype,
    };
  } catch (error) {
    console.error("GitHub API Error:", error);
    const fallbackName = username || "RateLimitedUser";
    return {
      year: WRAPPED_YEAR,
      username: fallbackName,
      avatarUrl: "https://github.com/ghost.png",
      totalCommits: 404,
      totalHours: 300,
      peakTime: "04:00",
      peakTimeCategory: "Vampire",
      hourlyActivity: [8, 12, 16, 20, 24, 5, 2, 1, 1, 2, 3, 4, 6, 5, 4, 5, 6, 7, 8, 9, 10, 12, 14, 10],
      topLanguages: [
        { name: "API Limits", count: 100, fill: COLORS.magenta },
        { name: "Rate Limits", count: 80, fill: COLORS.cyan },
      ],
      commitWords: ["rate limit exceeded", "fix", "wip", "sorry", "oops"],
      additions: 4040,
      deletions: 2026,
      ignoredReviews: 99,
      forcePushes: 99,
      fridayDeploys: 99,
      heaviestRepo: "github_api",
      heaviestRepoSizeKb: 40400,
      totalRepos: 42,
      totalStars: 0,
      abandonedRepos: 38,
      topStarredRepo: { name: "github_api", stars: 0, language: "JSON" },
      commitDates: [],
      commitVibe: {
        sins: [
          { label: 'fix / hotfix', count: 40, color: COLORS.rose },
          { label: 'oops / typo', count: 26, color: COLORS.cyan },
          { label: 'ai / agent', count: 19, color: COLORS.violet },
        ],
        shortestCommit: "fix",
        avgLength: 9,
        vibeCoderScore: 99,
        vibeLabel: "API GHOST",
        roast: "You hit GitHub's rate limit faster than you hit production.",
      },
      developerRank: 'F',
      rankTitle: 'Rate-Limited Ghost',
      cardId: computeDeterministicId(fallbackName),
      archetype: { name: "The Ghost", description: "You code so fast the API can't keep up.", quote: "403 Forbidden." },
    };
  }
}