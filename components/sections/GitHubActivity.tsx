"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { Chapter } from "@/components/ui/Shared";
import { profile } from "@/data/profile";

const username = new URL(profile.github).pathname.split("/")[1];
const feed = `https://github-contributions-api.jogruber.de/v4/${username}?y=last`;
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

type Day = { date: string; count: number; level: number };

async function loadCalendar(signal: AbortSignal): Promise<Day[]> {
  const response = await fetch(feed, { signal, referrerPolicy: "no-referrer" });
  if (!response.ok) throw new Error("Contribution feed unavailable");
  const { contributions: days } = await response.json();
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

function countLabel(count: number) {
  return `${count.toLocaleString("en-US")} contribution${count === 1 ? "" : "s"}`;
}

function Calendar({ days }: { days: Day[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [selected, select] = useState(days.length - 1);
  const [hovered, hover] = useState<number | null>(null);
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const active = days[hovered ?? selected];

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
            role="group" aria-label="Daily GitHub contributions. Use arrow keys to explore days and weeks."
            onMouseLeave={() => hover(null)}>
            {days.map((day, i) => {
              const column = Math.floor((i + offset) / 7) + 1;
              return day.date.endsWith("-01") && column <= weeks - 2 ?
                <span key={day.date} aria-hidden="true" style={{gridColumn: column, gridRow: 1}}>
                  {monthFormat.format(new Date(day.date))}
                </span> : null;
            })}
            {days.map(({ date, count, level }, i) => (
              <button key={date} data-level={level} tabIndex={i === selected ? 0 : -1}
                aria-label={`${dateFormat.format(new Date(date))}, ${countLabel(count)}`}
                style={{gridColumn: Math.floor((i + offset) / 7) + 1, gridRow: (i + offset) % 7 + 2}}
                onMouseEnter={() => hover(i)} onClick={() => select(i)} onFocus={() => { hover(null); select(i); }}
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

export function GitHubActivity() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]);
    loadCalendar(signal).then(setDays).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, [attempt]);

  return (
    <section className="chapter activity" id="activity" aria-label="GitHub activity">
      <Chapter number="05" name="Contributions" title="GitHub activity"/>
      <div className="calendar-wrap">
        <a className="link" href={profile.github}><Github size={17}/>@{username}<ArrowUpRight size={15}/></a>
        {days ? <Calendar days={days}/> :
          <div className="calendar-status" role="status">
            {failed ? <>Contribution history unavailable.
              <button className="link" onClick={() => {setFailed(false); retry(n => n + 1);}}>Try again</button>
            </> : "Loading contributions…"}
          </div>}
      </div>
    </section>
  );
}
