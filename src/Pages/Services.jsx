import QuoteBanner from "../Components/QuoteBanner";
import ServicesHero from "../Components/ServicesHero";
import TechnicalEdge from "../Components/TechnicalEdge";
import ServicesCard from "../Components/ServicesCard";
import SEO from "../Components/SEO";

const Services = () => {
  return (
    <>
    <SEO
 title="Website Development Services | LiteHuntTech"
 description="Custom React websites, landing pages, business websites, portfolio websites and more."
 url="https://litehunttech.online/services"
/>
      <ServicesHero />
      <ServicesCard />
      <TechnicalEdge />
      <QuoteBanner />
    </>
  );
};

export default Services;
