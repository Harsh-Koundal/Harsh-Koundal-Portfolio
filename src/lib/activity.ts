import 'server-only';
import snapshot from '@/data/activity-snapshot.json';
import { personal } from '@/data/portfolio';
import { parseCalendar, type Day, type Profile, type Repo, type LeetData } from './activity-format';

export type Activity = {
  github: {profile: Profile; repos: Repo[]; days: Day[]; profileSource: string; repoSource: string; calendarSource: string};
  leetcode: LeetData & {source: string};
};

async function cachedFetch(url: string, init?: RequestInit) {
  const response = await fetch(url, {...init, signal: AbortSignal.timeout(4500), next: {revalidate: 21600}});
  if (!response.ok) throw new Error('Upstream activity unavailable');
  return response;
}

export async function loadActivity(): Promise<Activity> {
  const login = personal.githubUser;
  const headers = {Accept: 'application/vnd.github+json', ...(process.env.GITHUB_TOKEN ? {Authorization: `Bearer ${process.env.GITHUB_TOKEN}`} : {})};
  const base = `https://api.github.com/users/${login}`;
  const year = new Date().getUTCFullYear();
  const [profile, repos, calendar, coding] = await Promise.allSettled([
    cachedFetch(base, {headers}).then(r => r.json() as Promise<Profile>),
    (async () => {
      const all: Repo[] = [];
      for (let page = 1; page <= 5; page++) {
        const response = await cachedFetch(`${base}/repos?type=owner&sort=pushed&per_page=100&page=${page}`, {headers});
        const batch = await response.json() as Repo[];
        all.push(...batch);
        if (batch.length < 100) return all;
      }
      throw new Error('Repository inventory incomplete');
    })(),
    (async () => {
      const r = await cachedFetch(`https://github.com/users/${login}/contributions?from=${year}-01-01&to=${year}-12-31`);
      const days = parseCalendar(await r.text());
      if (!days.length) throw new Error('Contribution calendar unavailable');
      return days;
    })(),
    (async () => {
      const r = await cachedFetch('https://leetcode.com/graphql', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          query: 'query Activity($user: String!) { matchedUser(username: $user) { profile { ranking } submitStatsGlobal { acSubmissionNum { difficulty count } } userCalendar { submissionCalendar } } recentAcSubmissionList(username: $user, limit: 5) { title titleSlug timestamp } }',
          variables: {user: personal.leetcodeUser},
        }),
      });
      const {data, errors} = await r.json() as {data?: LeetData; errors?: unknown};
      if (errors || !data?.matchedUser) throw new Error('LeetCode profile unavailable');
      return data;
    })(),
  ]);
  return {
    github: {
      profile: profile.status === 'fulfilled' ? profile.value : snapshot.profile,
      repos: repos.status === 'fulfilled' ? repos.value : snapshot.repos,
      days: calendar.status === 'fulfilled' ? calendar.value : snapshot.days,
      profileSource: profile.status === 'fulfilled' ? 'GitHub API' : snapshot.asOf,
      repoSource: repos.status === 'fulfilled' ? 'GitHub API' : snapshot.asOf,
      calendarSource: calendar.status === 'fulfilled' ? 'GitHub profile' : snapshot.asOf,
    },
    leetcode: {...(coding.status === 'fulfilled' ? coding.value : snapshot.leet), source: coding.status === 'fulfilled' ? 'LeetCode profile' : snapshot.asOf},
  };
}
