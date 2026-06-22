// SportVerse static global data.
// All content is fixed so every user sees the same thing on every refresh.

export const SPORT_CATEGORIES = [
  {
    id: "football",
    name: "Football",
    emoji: "⚽",
    tagline: "The beautiful game",
    gradient: "from-emerald-400 via-teal-400 to-cyan-400",
    accent: "#16e0a3",
    fans: "3.5B",
    leagues: ["Premier League", "La Liga", "Serie A", "Bundesliga"],
  },
  {
    id: "cricket",
    name: "Cricket",
    emoji: "🏏",
    tagline: "Gentleman's game gone global",
    gradient: "from-amber-400 via-orange-400 to-rose-400",
    accent: "#ff7a18",
    fans: "2.5B",
    leagues: ["IPL", "BBL", "The Hundred", "PSL"],
  },
  {
    id: "basketball",
    name: "Basketball",
    emoji: "🏀",
    tagline: "Above the rim",
    gradient: "from-orange-500 via-red-500 to-pink-500",
    accent: "#ff3d77",
    fans: "2.2B",
    leagues: ["NBA", "EuroLeague", "WNBA", "CBA"],
  },
  {
    id: "tennis",
    name: "Tennis",
    emoji: "🎾",
    tagline: "Power, grace, precision",
    gradient: "from-lime-400 via-green-400 to-emerald-400",
    accent: "#a3ff16",
    fans: "1B",
    leagues: ["Wimbledon", "US Open", "Roland Garros", "Aus Open"],
  },
  {
    id: "racing",
    name: "Formula Racing",
    emoji: "🏎️",
    tagline: "Pure adrenaline at 350 km/h",
    gradient: "from-red-500 via-rose-500 to-fuchsia-500",
    accent: "#ff2d55",
    fans: "1.5B",
    leagues: ["Formula 1", "Formula E", "IndyCar", "MotoGP"],
  },
  {
    id: "esports",
    name: "Esports",
    emoji: "🎮",
    tagline: "The digital arena",
    gradient: "from-violet-500 via-purple-500 to-indigo-500",
    accent: "#9b5cff",
    fans: "0.5B",
    leagues: ["LoL Worlds", "The International", "CS Major", "Valorant"],
  },
];

export const LIVE_MATCHES = [
  {
    id: "m1",
    sport: "Football",
    emoji: "⚽",
    league: "Champions League",
    status: "LIVE",
    minute: "72'",
    home: { name: "Real Madrid", short: "RMA", score: 2, flag: "🇪🇸" },
    away: { name: "Man City", short: "MCI", score: 2, flag: "🏴" },
    venue: "Santiago Bernabéu",
  },
  {
    id: "m2",
    sport: "Cricket",
    emoji: "🏏",
    league: "T20 World Cup",
    status: "LIVE",
    minute: "Inn 2 · 14.3 ov",
    home: { name: "India", short: "IND", score: "186/4", flag: "🇮🇳" },
    away: { name: "Australia", short: "AUS", score: "142/6", flag: "🇦🇺" },
    venue: "Eden Gardens",
  },
  {
    id: "m3",
    sport: "Basketball",
    emoji: "🏀",
    league: "NBA Finals",
    status: "LIVE",
    minute: "Q3 · 4:18",
    home: { name: "Lakers", short: "LAL", score: 78, flag: "🇺🇸" },
    away: { name: "Celtics", short: "BOS", score: 81, flag: "🇺🇸" },
    venue: "Crypto.com Arena",
  },
  {
    id: "m4",
    sport: "Tennis",
    emoji: "🎾",
    league: "Wimbledon · SF",
    status: "LIVE",
    minute: "Set 3",
    home: { name: "C. Alcaraz", short: "ALC", score: "6-4 3-6 4-2", flag: "🇪🇸" },
    away: { name: "J. Sinner", short: "SIN", score: "4-6 6-3 2-4", flag: "🇮🇹" },
    venue: "Centre Court",
  },
  {
    id: "m5",
    sport: "Formula Racing",
    emoji: "🏎️",
    league: "Monaco GP",
    status: "LIVE",
    minute: "Lap 48/78",
    home: { name: "M. Verstappen", short: "VER", score: "P1", flag: "🇳🇱" },
    away: { name: "L. Hamilton", short: "HAM", score: "P2", flag: "🇬🇧" },
    venue: "Circuit de Monaco",
  },
  {
    id: "m6",
    sport: "Esports",
    emoji: "🎮",
    league: "LoL Worlds · Final",
    status: "LIVE",
    minute: "Game 4",
    home: { name: "T1", short: "T1", score: 2, flag: "🇰🇷" },
    away: { name: "G2 Esports", short: "G2", score: 1, flag: "🇪🇺" },
    venue: "O2 Arena, London",
  },
];

export const UPCOMING_EVENTS = [
  { id: "e1", title: "El Clásico", sport: "Football", emoji: "⚽", date: "Aug 24, 2026", time: "20:00 CET", venue: "Camp Nou", city: "Barcelona" },
  { id: "e2", title: "The Ashes · 1st Test", sport: "Cricket", emoji: "🏏", date: "Sep 02, 2026", time: "11:00 GMT", venue: "Lord's", city: "London" },
  { id: "e3", title: "NBA All-Star Game", sport: "Basketball", emoji: "🏀", date: "Sep 14, 2026", time: "19:30 ET", venue: "Madison Square Garden", city: "New York" },
  { id: "e4", title: "US Open · Final", sport: "Tennis", emoji: "🎾", date: "Sep 13, 2026", time: "16:00 ET", venue: "Arthur Ashe Stadium", city: "New York" },
  { id: "e5", title: "Italian Grand Prix", sport: "Formula Racing", emoji: "🏎️", date: "Sep 06, 2026", time: "15:00 CET", venue: "Monza", city: "Milan" },
  { id: "e6", title: "The International", sport: "Esports", emoji: "🎮", date: "Oct 10, 2026", time: "10:00 PT", venue: "Climate Pledge Arena", city: "Seattle" },
];

export const NEWS = [
  {
    id: "n1",
    category: "Football",
    emoji: "⚽",
    title: "Galáctico transfer shakes the summer window",
    excerpt: "A record-breaking €180M move redraws the balance of power across Europe's elite as two giants enter a bidding war.",
    author: "Sofia Marquez",
    readTime: "4 min",
    tag: "Transfer",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "n2",
    category: "Cricket",
    emoji: "🏏",
    title: "Teenage prodigy smashes fastest century in T20 history",
    excerpt: "A breathtaking 31-ball hundred lights up the world stage, announcing the arrival of cricket's next global superstar.",
    author: "Arjun Nair",
    readTime: "3 min",
    tag: "Record",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "n3",
    category: "Basketball",
    emoji: "🏀",
    title: "Buzzer-beater forces a Game 7 thriller",
    excerpt: "An impossible fadeaway at the horn sends the series to a decider, with the arena erupting into pandemonium.",
    author: "Marcus Lee",
    readTime: "5 min",
    tag: "Playoffs",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "n4",
    category: "Formula Racing",
    emoji: "🏎️",
    title: "Rookie stuns the grid with maiden pole position",
    excerpt: "A flawless qualifying lap under the lights delivers a fairytale front-row start and a new fan favourite.",
    author: "Elena Rossi",
    readTime: "4 min",
    tag: "Qualifying",
    image: "https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "n5",
    category: "Tennis",
    emoji: "🎾",
    title: "Five-set epic crowned the match of the decade",
    excerpt: "Nearly five hours of relentless brilliance ends with a champion in tears and a crowd on its feet.",
    author: "Daniel Kim",
    readTime: "6 min",
    tag: "Grand Slam",
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "n6",
    category: "Esports",
    emoji: "🎮",
    title: "Underdog roster lifts the world championship trophy",
    excerpt: "A storybook run from the play-ins to the title redefines what's possible in competitive gaming.",
    author: "Yuki Tanaka",
    readTime: "3 min",
    tag: "Champions",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
  },
];

export const ATHLETES = [
  { id: "a1", name: "Lina Torres", sport: "Football", emoji: "⚽", country: "Spain", flag: "🇪🇸", role: "Forward", rating: 96, titles: 14, image: "https://images.unsplash.com/photo-1593766827228-8737b4534aa6?auto=format&fit=crop&w=600&q=80" },
  { id: "a2", name: "Rohan Mehta", sport: "Cricket", emoji: "🏏", country: "India", flag: "🇮🇳", role: "All-rounder", rating: 94, titles: 9, image: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?auto=format&fit=crop&w=600&q=80" },
  { id: "a3", name: "Jamal Carter", sport: "Basketball", emoji: "🏀", country: "USA", flag: "🇺🇸", role: "Point Guard", rating: 97, titles: 5, image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=600&q=80" },
  { id: "a4", name: "Mei Watanabe", sport: "Tennis", emoji: "🎾", country: "Japan", flag: "🇯🇵", role: "Singles", rating: 93, titles: 11, image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=600&q=80" },
  { id: "a5", name: "Lucas Bauer", sport: "Formula Racing", emoji: "🏎️", country: "Germany", flag: "🇩🇪", role: "Driver", rating: 95, titles: 3, image: "https://images.unsplash.com/photo-1583900985737-6d0495555783?auto=format&fit=crop&w=600&q=80" },
  { id: "a6", name: "Soo-jin Park", sport: "Esports", emoji: "🎮", country: "South Korea", flag: "🇰🇷", role: "Mid Laner", rating: 92, titles: 7, image: "https://images.unsplash.com/photo-1542652694-40abf526446e?auto=format&fit=crop&w=600&q=80" },
  { id: "a7", name: "Diego Fernández", sport: "Football", emoji: "⚽", country: "Argentina", flag: "🇦🇷", role: "Playmaker", rating: 95, titles: 12, image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=600&q=80" },
  { id: "a8", name: "Amara Okafor", sport: "Basketball", emoji: "🏀", country: "Nigeria", flag: "🇳🇬", role: "Center", rating: 91, titles: 4, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80" },
];

export const TEAMS = [
  { id: "t1", name: "Madrid Galácticos", sport: "Football", emoji: "⚽", city: "Madrid", flag: "🇪🇸", founded: 1902, trophies: 99, color: "#eaeaea" },
  { id: "t2", name: "Mumbai Titans", sport: "Cricket", emoji: "🏏", city: "Mumbai", flag: "🇮🇳", founded: 2008, trophies: 5, color: "#2b6bff" },
  { id: "t3", name: "LA Hoopers", sport: "Basketball", emoji: "🏀", city: "Los Angeles", flag: "🇺🇸", founded: 1947, trophies: 17, color: "#ff7a18" },
  { id: "t4", name: "Silver Arrows", sport: "Formula Racing", emoji: "🏎️", city: "Brackley", flag: "🇬🇧", founded: 1954, trophies: 8, color: "#16e0a3" },
  { id: "t5", name: "Seoul Phantoms", sport: "Esports", emoji: "🎮", city: "Seoul", flag: "🇰🇷", founded: 2013, trophies: 7, color: "#9b5cff" },
  { id: "t6", name: "London Royals", sport: "Football", emoji: "⚽", city: "London", flag: "🏴", founded: 1886, trophies: 44, color: "#ff3d77" },
];

export const STADIUMS = [
  { id: "s1", name: "Camp Nou", city: "Barcelona", country: "Spain", capacity: "99,354", image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80" },
  { id: "s2", name: "Eden Gardens", city: "Kolkata", country: "India", capacity: "68,000", image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=900&q=80" },
  { id: "s3", name: "Madison Square Garden", city: "New York", country: "USA", capacity: "20,789", image: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=900&q=80" },
  { id: "s4", name: "Circuit de Monaco", city: "Monte Carlo", country: "Monaco", capacity: "37,000", image: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=900&q=80" },
  { id: "s5", name: "Wembley Stadium", city: "London", country: "England", capacity: "90,000", image: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=900&q=80" },
  { id: "s6", name: "Maracanã", city: "Rio de Janeiro", country: "Brazil", capacity: "78,838", image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=900&q=80" },
];

export const RANKINGS = [
  { rank: 1, name: "Brazil", flag: "🇧🇷", sport: "Football", points: 1841, trend: "up" },
  { rank: 2, name: "India", flag: "🇮🇳", sport: "Cricket", points: 1798, trend: "up" },
  { rank: 3, name: "USA", flag: "🇺🇸", sport: "Basketball", points: 1765, trend: "same" },
  { rank: 4, name: "Spain", flag: "🇪🇸", sport: "Football", points: 1722, trend: "down" },
  { rank: 5, name: "Australia", flag: "🇦🇺", sport: "Cricket", points: 1690, trend: "up" },
  { rank: 6, name: "France", flag: "🇫🇷", sport: "Football", points: 1655, trend: "down" },
  { rank: 7, name: "South Korea", flag: "🇰🇷", sport: "Esports", points: 1640, trend: "up" },
  { rank: 8, name: "Italy", flag: "🇮🇹", sport: "Tennis", points: 1612, trend: "same" },
];

export const SPORT_OF_THE_DAY = {
  name: "Football",
  emoji: "⚽",
  title: "Football — The World's Game",
  blurb:
    "Played in over 200 nations by more than 250 million players, football is the most watched and loved sport on the planet. Today we celebrate the artistry, the rivalries, and the moments that unite billions.",
  stat1: { label: "Active players", value: "250M+" },
  stat2: { label: "Countries", value: "211" },
  stat3: { label: "World Cup viewers", value: "5B" },
  image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1200&q=80",
};

export const FUN_FACTS = [
  { id: "f1", emoji: "⚡", title: "Fastest serve", text: "The fastest recorded tennis serve clocked an astonishing 263.4 km/h." },
  { id: "f2", emoji: "🔥", title: "Longest match", text: "The longest tennis match lasted 11 hours and 5 minutes over three days." },
  { id: "f3", emoji: "🏆", title: "Most trophies", text: "One football club has won over 90 official titles across its history." },
  { id: "f4", emoji: "🚀", title: "Top speed", text: "An F1 car can accelerate from 0 to 100 km/h in roughly 2.4 seconds." },
  { id: "f5", emoji: "🎯", title: "Perfect game", text: "A perfect 147 break in snooker has been achieved in under 6 minutes." },
  { id: "f6", emoji: "🌍", title: "Global reach", text: "Esports viewership has surpassed many traditional sports finals worldwide." },
];

export const ACHIEVEMENTS = [
  { id: "ac1", emoji: "🥇", value: "1,200+", label: "Global titles tracked" },
  { id: "ac2", emoji: "🌐", value: "211", label: "Countries covered" },
  { id: "ac3", emoji: "👥", value: "5B+", label: "Fans worldwide" },
  { id: "ac4", emoji: "📊", value: "50K+", label: "Athletes profiled" },
];

export const STATS_BAR = [
  { value: "6", label: "Major sports" },
  { value: "24/7", label: "Live coverage" },
  { value: "150+", label: "Leagues" },
  { value: "100%", label: "Free to explore" },
];
