// Real live scores via ESPN's free public sports feed (no API key required).
// Falls back to static demo matches for sports ESPN doesn't expose cleanly.

import { LIVE_MATCHES } from "./sportsData.js";

const ESPN = "https://site.api.espn.com/apis/site/v2/sports";

// Sports we can pull real, team-vs-team scoreboards for.
// Several leagues per sport so something is in-season year-round.
const SOURCES = [
  { sportId: "football", sport: "Football", emoji: "⚽", paths: ["soccer/uefa.champions", "soccer/eng.1", "soccer/usa.1", "soccer/fifa.cwc"] },
  { sportId: "basketball", sport: "Basketball", emoji: "🏀", paths: ["basketball/nba"] },
  { sportId: "baseball", sport: "Baseball", emoji: "⚾", paths: ["baseball/mlb"] },
  { sportId: "hockey", sport: "Hockey", emoji: "🏒", paths: ["hockey/nhl"] },
];

// Sports kept as demo (ESPN unsupported or different data shape).
const DEMO_SPORT_IDS = ["cricket", "tennis", "racing", "esports", "mma", "volleyball", "badminton", "olympics"];

const SPORT_NAME_TO_ID = {
  Football: "football",
  Cricket: "cricket",
  Basketball: "basketball",
  Tennis: "tennis",
  "Formula Racing": "racing",
  Esports: "esports",
  Baseball: "baseball",
  Hockey: "hockey",
  "UFC/MMA": "mma",
  Volleyball: "volleyball",
  Badminton: "badminton",
  Olympics: "olympics",
};

function statusLabel(state) {
  if (state === "in") return "LIVE";
  if (state === "post") return "FINAL";
  return "UPCOMING";
}

function normalizeEvent(event, source, leagueAbbr) {
  const comp = event?.competitions?.[0];
  if (!comp || !Array.isArray(comp.competitors) || comp.competitors.length < 2) return null;

  const home = comp.competitors.find((c) => c.homeAway === "home") || comp.competitors[0];
  const away = comp.competitors.find((c) => c.homeAway === "away") || comp.competitors[1];
  const state = comp.status?.type?.state || "pre";

  return {
    id: `espn-${event.id}`,
    sport: source.sport,
    sportId: source.sportId,
    emoji: source.emoji,
    league: leagueAbbr || source.sport,
    status: statusLabel(state),
    state,
    minute: comp.status?.type?.shortDetail || "",
    home: {
      name: home.team?.shortDisplayName || home.team?.displayName || "Home",
      score: home.score ?? "0",
      logo: home.team?.logo || null,
      flag: "🏟️",
    },
    away: {
      name: away.team?.shortDisplayName || away.team?.displayName || "Away",
      score: away.score ?? "0",
      logo: away.team?.logo || null,
      flag: "🏟️",
    },
    venue: comp.venue?.fullName || "",
  };
}

async function fetchScoreboard(path) {
  const res = await fetch(`${ESPN}/${path}/scoreboard`);
  if (!res.ok) throw new Error(`ESPN ${path} ${res.status}`);
  return res.json();
}

async function fetchSource(source) {
  const results = await Promise.allSettled(source.paths.map(fetchScoreboard));
  const matches = [];
  for (const r of results) {
    if (r.status !== "fulfilled") continue;
    const data = r.value;
    const abbr = data?.leagues?.[0]?.abbreviation || data?.leagues?.[0]?.name;
    for (const ev of data?.events || []) {
      const m = normalizeEvent(ev, source, abbr);
      if (m) matches.push(m);
    }
  }
  return matches;
}

// Demo matches for sports without real feeds, tagged with sportId.
const DEMO_MATCHES = LIVE_MATCHES
  .map((m) => ({ ...m, sportId: SPORT_NAME_TO_ID[m.sport], demo: true }))
  .filter((m) => DEMO_SPORT_IDS.includes(m.sportId));

function sortMatches(matches) {
  const order = { LIVE: 0, UPCOMING: 1, FINAL: 2 };
  return [...matches].sort((a, b) => (order[a.status] ?? 3) - (order[b.status] ?? 3));
}

export async function getLiveMatches() {
  const settled = await Promise.allSettled(SOURCES.map(fetchSource));
  let real = [];
  for (const s of settled) {
    if (s.status === "fulfilled") real = real.concat(s.value);
  }

  // For each real sport, prefer live > upcoming, cap to keep the grid tidy.
  const bySport = {};
  for (const m of real) {
    (bySport[m.sportId] ||= []).push(m);
  }
  const trimmedReal = [];
  for (const id of Object.keys(bySport)) {
    trimmedReal.push(...sortMatches(bySport[id]).slice(0, 4));
  }

  return sortMatches([...trimmedReal, ...DEMO_MATCHES]);
}

export { DEMO_MATCHES };
