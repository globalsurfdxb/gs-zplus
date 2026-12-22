import Hero from "./sections/Hero";
import About from "./sections/About";
import Commitment from "./sections/Commitment";
import { aboutData, commitmentData, heroData } from "./data";

const Index = () => {
  return (
    <>
      <Hero data={heroData} />
      <About data={aboutData} />
      <Commitment data={commitmentData} />
    </>
  );
};

export default Index;
