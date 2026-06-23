// Real live scores via ESPN's free public sports feed (no API key required).
// Covers team sports, cricket, tennis and MMA. Demo data is only used as an
// offline fallback (see useLiveScores), never mixed into real results.

const ESPN = "https://site.api.espn.com/apis/site/v2/sports";

// type "team"    -> competitions[0].competitors[] have .team and .score
// type "tennis"  -> groupings[].competitions[].competitors[] are athletes w/ linescores
// type "mma"     -> competitions[] are fights, competitors[] are athletes
const SOURCES = [
  {
    sportId: "football",
    sport: "Football",
    emoji: "⚽",
    type: "team",
    paths: [
      "soccer/uefa.champions",
      "soccer/eng.1",
      "soccer/esp.1",
      "soccer/ita.1",
      "soccer/ger.1",
      "soccer/usa.1",
      "soccer/fifa.cwc",
    ],
  },
  { sportId: "basketball", sport: "Basketball", emoji: "🏀", type: "team", paths: ["basketball/nba", "basketball/wnba"] },
  { sportId: "baseball", sport: "Baseball", emoji: "⚾", type: "team", paths: ["baseball/mlb"] },
  { sportId: "hockey", sport: "Hockey", emoji: "🏒", type: "team", paths: ["hockey/nhl"] },
  { sportId: "cricket", sport: "Cricket", emoji: "🏏", type: "team", paths: ["cricket/8048"] },
  { sportId: "tennis", sport: "Tennis", emoji: "🎾", type: "tennis", paths: ["tennis/atp", "tennis/wta"] },
  { sportId: "mma", sport: "UFC/MMA", emoji: "🥊", type: "mma", paths: ["mma/ufc"] },
];

const STATE_LABEL = { in: "LIVE", post: "FINAL", pre: "UPCOMING" };

function initials(name) {
  if (!name) return "—";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 3).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function teamSide(c, sportId) {
  let score = c?.score != null ? String(c.score) : "";
  if (sportId === "cricket") score = score.split(" (")[0]; // trim "(18/20 ov...)"
  return {
    name: c?.team?.shortDisplayName || c?.team?.displayName || c?.team?.name || "TBD",
    abbrev: c?.team?.abbreviation || initials(c?.team?.displayName),
    score,
    logo: c?.team?.logo || c?.team?.logos?.[0]?.href || null,
  };
}

function athleteSide(c, { withScore = true } = {}) {
  const ls = Array.isArray(c?.linescores) ? c.linescores.map((s) => s.value).join(" ") : "";
  return {
    name: c?.athlete?.shortName || c?.athlete?.displayName || "TBD",
    abbrev: initials(c?.athlete?.displayName),
    score: withScore ? ls : c?.winner ? "W" : "",
    logo: c?.athlete?.flag?.href || c?.athlete?.headshot?.href || null,
  };
}

function buildMatch({ id, source, league, status, minute, home, away, venue, date }) {
  return {
    id: `espn-${source.sportId}-${id}`,
    sport: source.sport,
    sportId: source.sportId,
    emoji: source.emoji,
    league: league || source.sport,
    status: STATE_LABEL[status] || "UPCOMING",
    state: status,
    minute: minute || "",
    home,
    away,
    venue: venue || "",
    date: date || null,
  };
}

// Window of dates to fetch so finished (previous) games show up, not just today.
function dateRange(daysBack = 6, daysFwd = 3) {
  const fmt = (d) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - daysBack);
  const end = new Date(now);
  end.setDate(now.getDate() + daysFwd);
  return `${fmt(start)}-${fmt(end)}`;
}

function parseTeam(data, source) {
  const league = data?.leagues?.[0]?.abbreviation || data?.leagues?.[0]?.name;
  const out = [];
  for (const ev of data?.events || []) {
    const comp = ev?.competitions?.[0];
    const cs = comp?.competitors;
    if (!Array.isArray(cs) || cs.length < 2) continue;
    const home = cs.find((c) => c.homeAway === "home") || cs[0];
    const away = cs.find((c) => c.homeAway === "away") || cs[1];
    out.push(
      buildMatch({
        id: ev.id,
        source,
        league,
        status: comp?.status?.type?.state,
        minute: comp?.status?.type?.shortDetail || comp?.status?.type?.detail,
        home: teamSide(home, source.sportId),
        away: teamSide(away, source.sportId),
        venue: comp?.venue?.fullName,
        date: comp?.date || ev?.date,
      })
    );
  }
  return out;
}

function parseTennis(data, source) {
  const out = [];
  for (const ev of data?.events || []) {
    for (const g of ev?.groupings || []) {
      for (const comp of g?.competitions || []) {
        const cs = comp?.competitors;
        if (!Array.isArray(cs) || cs.length < 2) continue;
        out.push(
          buildMatch({
            id: comp.id,
            source,
            league: ev.shortName || ev.name,
            status: comp?.status?.type?.state,
            minute: comp?.status?.type?.shortDetail || comp?.round?.displayName,
            home: athleteSide(cs[0]),
            away: athleteSide(cs[1]),
            venue: comp?.venue?.fullName || ev?.venue?.fullName,
            date: comp?.date || ev?.date,
          })
        );
      }
    }
  }
  return out;
}

function parseMma(data, source) {
  const out = [];
  for (const ev of data?.events || []) {
    for (const comp of ev?.competitions || []) {
      const cs = comp?.competitors;
      if (!Array.isArray(cs) || cs.length < 2) continue;
      out.push(
        buildMatch({
          id: comp.id,
          source,
          league: ev.shortName || ev.name,
          status: comp?.status?.type?.state,
          minute: comp?.status?.type?.shortDetail || ev?.status?.type?.shortDetail,
          home: athleteSide(cs[0], { withScore: false }),
          away: athleteSide(cs[1], { withScore: false }),
          venue: comp?.venue?.fullName || ev?.venues?.[0]?.fullName,
          date: comp?.date || ev?.date,
        })
      );
    }
  }
  return out;
}

const PARSERS = { team: parseTeam, tennis: parseTennis, mma: parseMma };

async function fetchScoreboard(path) {
  const res = await fetch(`${ESPN}/${path}/scoreboard?dates=${dateRange()}`);
  if (!res.ok) throw new Error(`ESPN ${path} ${res.status}`);
  return res.json();
}

async function fetchSource(source) {
  const parse = PARSERS[source.type];
  const results = await Promise.allSettled(source.paths.map(fetchScoreboard));
  const matches = [];
  for (const r of results) {
    if (r.status === "fulfilled") matches.push(...parse(r.value, source));
  }
  return matches;
}

const STATE_ORDER = { in: 0, pre: 1, post: 2 };
function ts(m) {
  return m.date ? new Date(m.date).getTime() : 0;
}
function sortMatches(list) {
  return [...list].sort((a, b) => {
    const so = (STATE_ORDER[a.state] ?? 3) - (STATE_ORDER[b.state] ?? 3);
    if (so !== 0) return so;
    if (a.state === "post") return ts(b) - ts(a); // most recent finished first
    return ts(a) - ts(b); // soonest upcoming first
  });
}

// De-dupe (a date range can repeat events across overlapping feeds).
function dedupe(list) {
  const seen = new Set();
  return list.filter((m) => (seen.has(m.id) ? false : seen.add(m.id)));
}

const PER_SPORT_CAP = 8;

export async function getLiveMatches() {
  const settled = await Promise.allSettled(SOURCES.map(fetchSource));
  const bySport = {};
  for (const s of settled) {
    if (s.status !== "fulfilled") continue;
    for (const m of s.value) (bySport[m.sportId] ||= []).push(m);
  }

  const out = [];
  for (const id of Object.keys(bySport)) {
    out.push(...sortMatches(dedupe(bySport[id])).slice(0, PER_SPORT_CAP));
  }
  return sortMatches(out);
}
