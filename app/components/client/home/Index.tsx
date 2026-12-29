import Hero from "./sections/Hero";
import About from "./sections/About";
import Commitment from "./sections/Commitment";
import Sectors from "./sections/Sectors";
import Innovation from "./sections/Innovation";
import Capital from "./sections/Capital";
import Sustainable from "./sections/Sustainable";
import Companies from "./sections/Companies";
import News from "./sections/News";
import Partner from "./sections/Partner";
import { aboutData, capitalData, commitmentData, heroData, innovationData, sectorsData, sustainableData, companiesData, newsData, partnerData } from "./data";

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
      <Companies data={companiesData} />
      <News data={newsData} />
      <Partner data={partnerData} />
    </>
  );
};

export default Index;
