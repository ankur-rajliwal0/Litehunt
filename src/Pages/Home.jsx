import Capabilities from "../Components/Capbilities";
import CTA from "../Components/CTA";
import Hero from "../Components/Hero";
import Portfolio from "../Components/Portfolio";
import Testimonial from "../Components/Testimonial";
import SEO from "../Components/SEO";
import organizationSchema from "../schema/organizationSchema";

const Home = () => {
  return (
    <>
         <SEO
        title="LiteHuntTech | Modern Website Development Company"
        description="LiteHuntTech builds fast, responsive and SEO-friendly websites using React. We help startups, businesses and professionals establish a strong online presence."
        keywords="React Developer, Website Development, Web Design, Frontend Developer, SEO Friendly Website, LiteHuntTech"
        url="https://litehunttech.online/"
         schema={organizationSchema}
      />
      <Hero />
      <Capabilities />
      <Portfolio />
      <Testimonial />
      <CTA />
    </>
  );
};

export default Home;
