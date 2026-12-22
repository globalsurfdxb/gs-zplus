import Hero from "./sections/Hero";
import About from "./sections/About";
import Commitment from "./sections/Commitment";
import Sectors from "./sections/Sectors";
import { aboutData, commitmentData, heroData, sectorsData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <About data={aboutData} />
      <Commitment data={commitmentData} />
      <Sectors data={sectorsData} />
    </>
  );
};

export default Index;
