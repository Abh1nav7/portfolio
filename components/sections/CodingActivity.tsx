"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { Chapter, LeetCodeIcon } from "@/components/ui/Shared";
import { profile } from "@/data/profile";

const github = new URL(profile.github).pathname.split("/")[1];
const leetcode = new URL(profile.leetcode).pathname.split("/")[2];
const sources = [
  { name: "GitHub", url: profile.github, username: github, Icon: Github, unit: "contribution",
    feed: `https://github-contributions-api.jogruber.de/v4/${github}?y=last` },
  { name: "LeetCode", url: profile.leetcode, username: leetcode, Icon: LeetCodeIcon, unit: "submission",
    feed: `https://alfa-leetcode-api.onrender.com/${leetcode}/calendar` },
] as const;
type Source = typeof sources[number];
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

type Day = { date: string; count: number; level: number };

function submissionDays(calendar: unknown): Day[] {
  // LeetCode supplies only active days, keyed by UTC midnight in Unix seconds.
  const counts = typeof calendar === "string" ? JSON.parse(calendar) : calendar;
  if (!counts || typeof counts !== "object" || Array.isArray(counts) ||
    !Object.entries(counts).every(([key, value]) => /^\d+$/.test(key) && Number(key) % 86400 === 0 &&
      typeof value === "number" && Number.isSafeInteger(value) && value >= 0)) {
    throw new Error("Invalid submission calendar");
  }
  const today = Math.floor(Date.now() / 86400000);
  return Array.from({ length: 365 }, (_, i) => {
    const timestamp = (today - 364 + i) * 86400;
    const date = new Date(timestamp * 1000).toISOString().slice(0, 10);
    const count = counts[timestamp] ?? 0;
    const level = count >= 10 ? 4 : count >= 5 ? 3 : count >= 2 ? 2 : count;
    return { date, count, level };
  });
}

async function loadCalendar(source: Source, signal: AbortSignal): Promise<Day[]> {
  const response = await fetch(source.feed, { signal, referrerPolicy: "no-referrer" });
  if (!response.ok) throw new Error("Contribution feed unavailable");
  const data = await response.json();
  if (source.name === "LeetCode") return submissionDays(data.submissionCalendar);
  const { contributions: days } = data;
  if (!Array.isArray(days) || !days.length || days.length > 7 * 54 ||
    !days.every(day => day && /^\d{4}-\d{2}-\d{2}$/.test(day.date) && Number.isFinite(Date.parse(day.date)) &&
      Number.isInteger(day.count) && day.count >= 0 &&
      Number.isInteger(day.level) && day.level >= 0 && day.level <= 4)) {
    throw new Error("Invalid contribution data");
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  // Missing dates would shift every subsequent contribution onto the wrong weekday.
  if (days.some((day, i) => i && Date.parse(day.date) - Date.parse(days[i - 1].date) !== 86400000)) {
    throw new Error("Incomplete contribution calendar");
  }
  return days;
}

function Calendar({ days, source }: { days: Day[]; source: Source }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [selected, select] = useState(days.length - 1);
  const [hovered, hover] = useState<number | null>(null);
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const active = days[hovered ?? selected];

  function countLabel(count: number) {
    return `${count.toLocaleString("en-US")} ${source.unit}${count === 1 ? "" : "s"}`;
  }

  useEffect(() => {
    const el = viewport.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targets: Record<string, number> = {
      ArrowUp: index - 1, ArrowDown: index + 1, ArrowLeft: index - 7, ArrowRight: index + 7,
      Home: 0, End: days.length - 1,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    hover(null);
    const next = Math.max(0, Math.min(target, days.length - 1));
    viewport.current?.querySelectorAll("button")[next]?.focus();
  }

  return (
    <figure className="calendar">
      <figcaption>{countLabel(total)} in the last year</figcaption>
      <div className="calendar-plot">
        <div className="calendar-weekdays" aria-hidden="true">
          <span>Mon</span><span>Wed</span><span>Fri</span>
        </div>
        <div className="calendar-scroll" ref={viewport} tabIndex={-1}>
          <div className="calendar-weeks" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
            role="group" aria-label={`Daily ${source.name} ${source.unit}s. Use arrow keys to explore days and weeks.`}
            onPointerLeave={() => hover(null)}>
            {days.map((day, i) => {
              const column = Math.floor((i + offset) / 7) + 1;
              const labelMonth = day.date.endsWith("-01") || (i === 0 && new Date(day.date).getUTCDate() <= 10);
              return labelMonth && column <= weeks - 2 ?
                <span key={day.date} aria-hidden="true" style={{gridColumn: column, gridRow: 1}}>
                  {monthFormat.format(new Date(day.date))}
                </span> : null;
            })}
            {days.map(({ date, count, level }, i) => (
              <button key={date} data-level={level} tabIndex={i === selected ? 0 : -1}
                aria-label={`${dateFormat.format(new Date(date))}, ${countLabel(count)}`}
                style={{gridColumn: Math.floor((i + offset) / 7) + 1, gridRow: (i + offset) % 7 + 2}}
                onPointerMove={event => { if (event.pointerType === "mouse") hover(i); }}
                onClick={() => { hover(null); select(i); }} onFocus={() => { hover(null); select(i); }}
                onKeyDown={event => move(event, i)}/>
            ))}
          </div>
        </div>
      </div>
      <div className="calendar-base mono">
        <span>{dateFormat.format(new Date(active.date))} · {countLabel(active.count)}</span>
        <span className="calendar-key" aria-hidden="true">
          Less {[0, 1, 2, 3, 4].map(level => <i key={level} data-level={level}/>)} More
        </span>
      </div>
    </figure>
  );
}

function ActivityFeed({ source }: { source: Source }) {
  const { Icon, name, username, url, unit } = source;
  const [days, setDays] = useState<Day[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]);
    loadCalendar(source, signal).then(setDays).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, [attempt, source]);

  return (
    <div className="calendar-wrap">
      <a className="link" href={url}><Icon size={17}/>{name} @{username}<ArrowUpRight size={15}/></a>
      {days ? <Calendar days={days} source={source}/> :
        <div className="calendar-status" role="status">
          {failed ? <>{name} history unavailable.
            <button className="link" onClick={() => {setFailed(false); retry(n => n + 1);}}>Try again</button>
          </> : `Loading ${unit}s…`}
        </div>}
    </div>
  );
}

export function CodingActivity() {
  return (
    <section className="chapter activity" id="activity" aria-label="GitHub and LeetCode activity">
      <Chapter number="05" name="Contributions" title="Coding activity"/>
      {sources.map(source => <ActivityFeed key={source.name} source={source}/>)}
    </section>
  );
}
