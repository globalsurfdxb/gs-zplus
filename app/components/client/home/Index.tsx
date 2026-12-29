import Hero from "./sections/Hero";
import About from "./sections/About";
import Commitment from "./sections/Commitment";
import Sectors from "./sections/Sectors";
import Innovation from "./sections/Innovation";
import Capital from "./sections/Capital";
import Sustainable from "./sections/Sustainable";
import { aboutData, capitalData, commitmentData, heroData, innovationData, sectorsData, sustainableData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <About data={aboutData} />
      <Commitment data={commitmentData} />
      <Sectors data={sectorsData} />
      <Innovation data={innovationData} />
      <Capital data={capitalData} />
      <Sustainable data={sustainableData} />
    </>
  );
};

export default Index;
