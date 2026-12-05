'use client';

import {useEffect, useState} from 'react';
import {ArrowUpRight, Github, Star} from 'lucide-react';
import {personal} from '@/data/portfolio';
import snapshot from '@/data/activity-snapshot.json';
import type {Activity} from '@/lib/activity';
import type {Day} from '@/lib/activity-format';

const fallback: Activity = {
  github: {...snapshot, profileSource:snapshot.asOf, repoSource:snapshot.asOf, calendarSource:snapshot.asOf},
  leetcode: {...snapshot.leet, source:snapshot.asOf},
};

export function useActivity() {
  const [data,setData] = useState(fallback);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/activity',{signal:controller.signal}).then(response => {
      if (!response.ok) throw new Error('Activity unavailable');
      return response.json() as Promise<Activity>;
    }).then(setData).catch(() => {});
    return () => controller.abort();
  }, []);
  return data;
}

function sourceLabel(source: string) {
  return /^\d/.test(source) ? `Verified snapshot · ${source}` : source;
}

function Heatmap({days,label}: {days: Day[]; label: string}) {
  const start = Date.parse(days[0]?.date ?? '');
  if (!Number.isFinite(start)) return null;
  const offset = new Date(start).getUTCDay();
  return (
    <div className="heatmap-scroll" tabIndex={0} role="region" aria-label={label}>
      <div className="heatmap">
        {days.map(day => {
          const index = Math.round((Date.parse(day.date)-start)/86400000)+offset;
          return <span key={day.date} className={`day level-${day.level}`} style={{gridRow:index%7+1,gridColumn:Math.floor(index/7)+1}} title={`${day.date} · ${day.count}`} aria-hidden="true"/>;
        })}
      </div>
    </div>
  );
}

export function ActivitySections() {
  const {github, leetcode} = useActivity();
  const year = github.days.at(-1)?.date.slice(0,4) ?? snapshot.asOf.slice(0,4);
  const currentDays = github.days.filter(day => day.date.startsWith(year));
  const contributions = currentDays.reduce((total,day) => total+day.count,0);
  const langs = new Map<string,number>();
  let stars = 0;
  github.repos.forEach(repo => {
    stars += repo.stargazers_count;
    if (repo.language && !repo.fork) langs.set(repo.language,(langs.get(repo.language) ?? 0)+1);
  });
  const topLanguages = [...langs].sort((a,b) => b[1]-a[1]).slice(0,5);
  const user = leetcode.matchedUser;
  const counts = user?.submitStatsGlobal.acSubmissionNum ?? [];
  const solved = counts.find(entry => entry.difficulty === 'All')?.count;
  const difficulties = ['Easy','Medium','Hard'].map(difficulty => ({difficulty,count:counts.find(entry => entry.difficulty === difficulty)?.count ?? 0}));
  const totalDifficulty = difficulties.reduce((total,entry) => total+entry.count,0);
  const easy = totalDifficulty ? difficulties[0].count/totalDifficulty*100 : 0;
  const medium = totalDifficulty ? easy+difficulties[1].count/totalDifficulty*100 : 0;
  const recent = leetcode.recentAcSubmissionList ?? [];
  const calendar = new Map<number,number>();
  try {
    const raw = JSON.parse(user?.userCalendar.submissionCalendar || '{}') as Record<string,number>;
    for (const [key,value] of Object.entries(raw)) {
      if (Number.isFinite(Number(key)) && Number.isFinite(value)) calendar.set(Number(key),value);
    }
  } catch {}
  const latest = Math.max(...calendar.keys());
  const lcDays = Number.isFinite(latest) ? Array.from({length:182},(_,i) => {
    const unix = latest-(181-i)*86400;
    const count = calendar.get(unix) ?? 0;
    return {date:new Date(unix*1000).toISOString().slice(0,10),count,level:count ? Math.min(Math.ceil(count/3),4) : 0};
  }) : [];
  return <>
    <section id="github" className="section shell">
      <div className="section-heading"><p className="eyebrow">Open source</p><h2>Open Source & GitHub Activity<span className="period">.</span></h2></div>
      <div className="activity-panel">
        <div className="activity-top"><p><Github size={18}/> <strong>@{personal.githubUser}</strong></p><a className="text-link" href={personal.socials.GitHub} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16}/></a></div>
        <div className="stats-grid">{[[contributions,`${year} contributions`],[github.profile.public_repos,'Public repositories'],[github.profile.followers,'Followers'],[stars,'Stars on public repositories']].map(([number,label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
        <Heatmap days={currentDays} label={`GitHub calendar for ${year}, ${contributions} total contributions`}/>
        <div className="calendar-caption"><span>{sourceLabel(github.calendarSource)}</span><span className="legend">Less {[0,1,2,3,4].map(level => <i key={level} className={`day level-${level}`}/>)} More</span></div>
        <ul className="tags language-tags" aria-label="Top languages by number of original repositories">{topLanguages.map(([lang,count]) => <li key={lang}>{lang} <span className="small">· {count}</span></li>)}</ul>
        <div className="repo-list">{github.repos.filter(repo => !repo.fork).slice(0,4).map(repo => <a key={repo.name} href={repo.html_url} target="_blank" rel="noreferrer"><span>{repo.name}</span><span className="small">{repo.language ?? 'Repository'} <Star size={13}/> {repo.stargazers_count} <ArrowUpRight size={14}/></span></a>)}</div>
        <p className="small">Profile data · {sourceLabel(github.profileSource)}. Repository data · {sourceLabel(github.repoSource)}.</p>
      </div>
    </section>
    <section id="coding" className="section shell">
      <div className="section-heading"><p className="eyebrow">Coding profiles</p><h2>Problem Solving & Algorithmic Thinking<span className="period">.</span></h2></div>
      <div className="coding-grid">
        <article className="activity-panel">
          <div className="activity-top"><h3>LeetCode</h3><a className="text-link" href={personal.socials.LeetCode} target="_blank" rel="noreferrer">View profile <ArrowUpRight size={15}/></a></div>
          {solved !== undefined && <div className="leetcode-metrics">
            <div className="donut" role="img" aria-label={`${solved} solved. ${difficulties.map(d => `${d.count} ${d.difficulty}`).join(', ')}.`} style={{background:`conic-gradient(#69d9b0 0 ${easy}%, #ffd183 ${easy}% ${medium}%, #f18eae ${medium}% 100%)`}}><div><strong>{solved}</strong><span>Solved</span></div></div>
            <div className="difficulty-list">{difficulties.map(({difficulty,count}) => <div key={difficulty}><span>{difficulty}</span><strong>{count}</strong></div>)}{user?.profile.ranking ? <div><span>Rank</span><strong>{user.profile.ranking.toLocaleString('en-US')}</strong></div> : null}</div>
          </div>}
          {!!lcDays.length && <><p className="small">Submission activity · 26 weeks through {lcDays.at(-1)?.date}</p><Heatmap days={lcDays} label="LeetCode submission activity calendar"/></>}
          {!!recent.length && <div className="repo-list">{recent.map(problem => <a key={`${problem.titleSlug}-${problem.timestamp}`} href={`https://leetcode.com/problems/${problem.titleSlug}/`} target="_blank" rel="noreferrer">{problem.title}<ArrowUpRight size={14}/></a>)}</div>}
          <p className="small">{sourceLabel(leetcode.source)}</p>
        </article>
        <article className="activity-panel codolio"><span className="profile-symbol" aria-hidden="true">{'{ }'}</span><h3>Codolio</h3><p>Follow my coding activity across platforms.</p><a className="button secondary" href={personal.socials.Codolio} target="_blank" rel="noreferrer">@aharsh009 <ArrowUpRight size={16}/></a></article>
      </div>
    </section>
  </>;
}
