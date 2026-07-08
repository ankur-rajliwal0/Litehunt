import EngineeringProcess from "../Components/EngineeringProcess";
import ReadyEngeneer from "../Components/ReadyEngeneer";
import SEO from "../Components/SEO";
import TechStack from "../Components/TechStack";
import WhyChooseHero from "../Components/WhyChooseHero";

const WhyChoose = () => {
  return (
    <>
      <SEO
        title="Why Choose LiteHuntTech | Reliable Web Development Partner"
        description="Discover why businesses choose LiteHuntTech for fast, scalable and SEO-optimized website development with modern technologies and dedicated support."
        keywords="why choose LiteHuntTech, professional web developer, reliable React developer, modern website development, SEO web design"
        url="https://litehunttech.online/why-choose-us"
      />
      <WhyChooseHero />
      <TechStack />
      <EngineeringProcess />
      <ReadyEngeneer />
    </>
  );
};

export default WhyChoose;
