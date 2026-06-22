import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import Hero from "../components/sections/Hero.jsx";
import SportsCategories from "../components/sections/SportsCategories.jsx";
import LiveMatches from "../components/sections/LiveMatches.jsx";
import SportOfTheDay from "../components/sections/SportOfTheDay.jsx";
import Athletes from "../components/sections/Athletes.jsx";
import NewsSection from "../components/sections/NewsSection.jsx";
import Rankings from "../components/sections/Rankings.jsx";
import Teams from "../components/sections/Teams.jsx";
import Stadiums from "../components/sections/Stadiums.jsx";
import Events from "../components/sections/Events.jsx";
import FunFacts from "../components/sections/FunFacts.jsx";
import CtaJoin from "../components/sections/CtaJoin.jsx";

export default function Landing() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <SportsCategories />
        <LiveMatches />
        <SportOfTheDay />
        <Athletes limit={4} />
        <NewsSection limit={3} />
        <Rankings />
        <Teams />
        <Stadiums />
        <Events />
        <FunFacts />
        <CtaJoin />
      </main>
      <Footer />
    </div>
  );
}
