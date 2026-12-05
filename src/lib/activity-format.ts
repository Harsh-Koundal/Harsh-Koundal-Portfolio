export type Day = {date: string; count: number; level: number};
export type Repo = {name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; fork: boolean};
export type Profile = {public_repos: number; followers: number};
export type LeetData = {
  matchedUser: {
    profile: {ranking: number};
    submitStatsGlobal: {acSubmissionNum: {difficulty: string; count: number}[]};
    userCalendar: {submissionCalendar: string};
  } | null;
  recentAcSubmissionList: {title: string; titleSlug: string; timestamp: string}[] | null;
};

export function parseCalendar(html: string): Day[] {
  const counts = new Map([...html.matchAll(/<tool-tip\b[^>]*\bfor="(contribution-day-component-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on/gi)]
    .map(match => [match[1], match[2] === 'No' ? 0 : Number(match[2].replaceAll(',', ''))]));
  return [...html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"\s+id="(contribution-day-component-[^"]+)"\s+data-level="([0-4])"/g)]
    .flatMap(([, date, id, level]) => counts.has(id) ? [{date, count: counts.get(id)!, level: Number(level)}] : [])
    .sort((a, b) => a.date.localeCompare(b.date));
}
