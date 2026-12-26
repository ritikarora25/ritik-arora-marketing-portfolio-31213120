import type { Persona } from "@/data/journey";
import StupaSportCard from "./experience/StupaSportCard";
import FreoCard from "./experience/FreoCard";
import Cars24Card from "./experience/Cars24Card";
import ApnaKlubCard from "./experience/ApnaKlubCard";
import KiranaBazaarCard from "./experience/KiranaBazaarCard";

interface Props {
  persona: Persona;
}

const PortfolioExperience = ({ persona }: Props) => {
  return (
    <section id="journey" className="wrap psection">
      <div className="section-head">
        <h2>The funnel, worked stage by stage</h2>
        <span className="section-tag">Five roles, five stages</span>
      </div>
      <div className="journey-flow" id="journeyFlow">
        <StupaSportCard persona={persona} />
        <FreoCard persona={persona} />
        <Cars24Card persona={persona} />
        <ApnaKlubCard persona={persona} />
        <KiranaBazaarCard persona={persona} />
      </div>
    </section>
  );
};

export default PortfolioExperience;
